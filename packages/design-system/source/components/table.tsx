"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { IconChevron } from "./icons.tsx";
import { textClasses } from "./text-classes.ts";

// The ID the table makes for its caption, and the way the caption tells the table the ID it
// has: this one, or the caller's own, so the region always points at the caption in the page.
// Outside a table the caption keeps the `id` of the caller.
type CaptionName = {
  ownId: string;
  setId: (id: string | undefined) => void;
};
const CaptionNameContext = createContext<CaptionName | undefined>(undefined);

export type TableCaptionProps = ClassNamed<ComponentProps<"caption">>;

// The name of a table, above it where its words start, in the small style in the muted ink. It
// names the table for a screen reader and names the region around it too. A caller who has a
// heading above the table that already names it hides the caption with the unseen class
// (`sr-only`), and never leaves it out. A caller's own `id` stays, and the region points at it.
export const TableCaption = function TableCaption({
  id: callerId,
  className,
  ...props
}: TableCaptionProps) {
  const name = useContext(CaptionNameContext);
  const id = callerId ?? name?.ownId;
  useEffect(() => {
    name?.setId(id);
    return () => name?.setId(undefined);
  }, [name, id]);
  return (
    <caption
      id={id}
      data-slot="table-caption"
      className={classNames(
        "caption-top pb-4 text-start text-small text-muted-ink",
        className,
      )}
      {...props}
    />
  );
};

// Whether the table fits its column, and, where it does not, which sides hide more of it.
type Look = { isFitting: boolean; isStart: boolean; isEnd: boolean };

export type TableProps = ClassNamed<ComponentProps<"table">> & {
  // The name of the region, for a table with no caption of its own. A table has the caption or
  // this: with no label the region is named by the caption. A table with neither points at
  // nothing, but stays a region with no name, which a screen reader passes over.
  label?: string;
  // Classes for the frame around the region that scrolls, such as its room above, which
  // `className` does not reach: it goes to the table itself.
  wrapperClassName?: string;
  // The first column stays in place while the rest of the table scrolls under it, so the name
  // of each row stays in view on a phone. Only for a table whose first column is its names.
  isStartFixed?: boolean;
};

// The first cell of every row, where the first column stays in place: on the ground, over the
// cells that scroll under it, with a hairline at its end once the table has scrolled.
const startFixed =
  "[&_tr>:first-child]:sticky [&_tr>:first-child]:start-0 [&_tr>:first-child]:z-10 [&_tr>:first-child]:bg-ground [&_tr>:first-child]:after:pointer-events-none [&_tr>:first-child]:after:absolute [&_tr>:first-child]:after:inset-y-0 [&_tr>:first-child]:after:end-0 [&_tr>:first-child]:after:w-px group-data-hidden-start/table-frame:[&_tr>:first-child]:after:bg-strong-line";

// The fill of a row is the fill of its `tr`, which the ground of a fixed cell would cover. So a
// fixed cell draws the fill of its row itself, over its ground and under its words: the same
// color, by the same rule. It covers the hairline above the cell too, as the fill of the row does.
const startFill =
  "[&_tr>:first-child]:before:pointer-events-none [&_tr>:first-child]:before:absolute [&_tr>:first-child]:before:inset-0 [&_tr>:first-child]:before:-z-1 [&_tbody>tr:not(:first-child)>:first-child]:before:-top-px [&_tr[data-selected]>:first-child]:before:bg-electric-blue-ink/quiet [@media(hover:hover)]:[&_tr[data-pressable]:not([data-selected]):hover>:first-child]:before:bg-ink/quiet";

// A check box that stands alone in a cell is a block, so the middle of the cell places it, on
// the middle of the row to the pixel. Left on the line of words it stands a pixel or two under
// the middle, and how far differs from one browser to the next. Alone means the box is the first
// thing of the cell and the unseen input that Base UI sets after it is the last.
const loneCheck =
  "[&_:is(td,th)>[data-slot=check]:first-child:has(+input:last-child)]:flex";

// The focus outline of the region, drawn by the frame around it: the outline of the button, three
// pixels clear of the lines of the table. Inside the region a fixed column would cover it. Only the
// focus of the region itself draws it, never the focus of a control in a cell.
const regionFocus =
  "outline-focus has-[>[data-slot=table-container]:focus-visible]:outline-(length:--line-strong) has-[>[data-slot=table-container]:focus-visible]:outline-offset-focus";

// A real table, exactly as wide as its column: its lines and the fill of a row start where the
// column starts and end where it ends, and nothing of it reaches further. Its words stand 12
// pixels in at each end, as the words of a field stand in from its outline, so the fill of a row
// never touches them. A table wider than its room scrolls sideways inside a region, so it never
// widens the page: a hairline stands at each side that hides more, so a word cut at the edge
// reads as the edge of a window, and the region takes the focus, so the arrow keys scroll it,
// with the focus outline three pixels outside. A table that fits needs neither, so its region
// clips nothing and takes no focus. It is named by the caption, or by `label`, so a table needs
// one of the two. A table that needs more room than its box has takes a least width from the
// caller, as a class on the table.
export const Table = function Table({
  className,
  wrapperClassName,
  label,
  isStartFixed = false,
  children,
  ...props
}: TableProps) {
  const ownCaptionId = useId();
  const [captionId, setCaptionId] = useState<string | undefined>(undefined);
  // On the server the table scrolls, so a wide one never widens the page before it is measured.
  const [look, setLook] = useState<Look>({
    isFitting: false,
    isStart: false,
    isEnd: false,
  });
  const region = useRef<HTMLDivElement>(null);
  const captionName = useMemo(
    () => ({ ownId: ownCaptionId, setId: setCaptionId }),
    [ownCaptionId],
  );

  // The region tells the frame whether the table fits, and which of its sides hide more of it,
  // each time it scrolls or changes its size. A table that can't shrink to its column is wider
  // than the region, whether the region clips it or not. A pixel is left over at each end, as a
  // browser may round the width.
  useEffect(() => {
    const element = region.current;
    if (element === null) {
      return undefined;
    }
    const measure = function measure() {
      const width = element.firstElementChild?.getBoundingClientRect().width;
      const isFitting = (width ?? 0) <= element.clientWidth + 1;
      const start = isFitting ? 0 : Math.abs(element.scrollLeft);
      const end = isFitting
        ? 0
        : element.scrollWidth - element.clientWidth - start;
      setLook((before) => {
        const after = { isFitting, isStart: start > 1, isEnd: end > 1 };
        return before.isFitting === after.isFitting &&
          before.isStart === after.isStart &&
          before.isEnd === after.isEnd
          ? before
          : after;
      });
    };
    measure();
    element.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    const table = element.firstElementChild;
    if (table !== null) {
      observer.observe(table);
    }
    return () => {
      element.removeEventListener("scroll", measure);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      data-slot="table-frame"
      data-hidden-start={look.isStart ? "" : undefined}
      data-hidden-end={look.isEnd ? "" : undefined}
      className={classNames(
        regionFocus,
        "group/table-frame relative min-w-0 rounded-control after:pointer-events-none after:absolute after:inset-y-0 after:end-0 after:z-20 after:w-px data-hidden-end:after:bg-strong-line",
        isStartFixed
          ? ""
          : "before:pointer-events-none before:absolute before:inset-y-0 before:start-0 before:z-20 before:w-px data-hidden-start:before:bg-strong-line",
        wrapperClassName,
      )}>
      <div
        ref={region}
        data-slot="table-container"
        data-fits={look.isFitting ? "" : undefined}
        role="region"
        aria-label={label}
        aria-labelledby={label === undefined ? captionId : undefined}
        // The region is no widget, but while it scrolls it takes the focus on purpose: it is the
        // way for a keyboard to scroll a table wider than its box, as the rule for a scrolling
        // region asks. Its outline is drawn by the frame, outside it, where no cell can cover it.
        tabIndex={look.isFitting ? undefined : 0}
        className="overflow-x-auto outline-none data-fits:overflow-visible">
        <CaptionNameContext value={captionName}>
          <table
            data-slot="table"
            className={classNames(
              "w-full border-separate border-spacing-0 text-body text-ink",
              loneCheck,
              isStartFixed ? startFixed : "",
              isStartFixed ? startFill : "",
              className,
            )}
            {...props}>
            {children}
          </table>
        </CaptionNameContext>
      </div>
    </div>
  );
};

export type TableHeaderProps = ClassNamed<ComponentProps<"thead">>;

// The head of the table: one row of headings over one hairline of Slate at its full strength, the
// line of a field, so the head reads as the top of the table and stays quiet.
export const TableHeader = function TableHeader({
  className,
  ...props
}: TableHeaderProps) {
  return (
    <thead
      data-slot="table-header"
      className={classNames(
        "[&>tr>*]:border-b [&>tr>*]:border-field-line",
        className,
      )}
      {...props}
    />
  );
};

export type TableBodyProps = ClassNamed<ComponentProps<"tbody">>;

// The rows of the table. A quiet hairline of Slate stands between two rows: above every row but
// the first, so none stands under the last. The lines never move: the fill of a row lies under
// them. A number in a row stands at the semi-bold weight, so it reads as data.
export const TableBody = function TableBody({
  className,
  ...props
}: TableBodyProps) {
  return (
    <tbody
      data-slot="table-body"
      className={classNames(
        "[&_td[data-number]]:font-semi-bold [&>tr:not(:first-child)>*]:border-t [&>tr:not(:first-child)>*]:border-field-line/24",
        className,
      )}
      {...props}
    />
  );
};

export type TableFooterProps = ClassNamed<ComponentProps<"tfoot">>;

// The foot of the table, such as an amount in all: the line of the head above it, and its cells
// in the bold weight, so a sum under its column is the strongest number of it.
export const TableFooter = function TableFooter({
  className,
  ...props
}: TableFooterProps) {
  return (
    <tfoot
      data-slot="table-footer"
      className={classNames(
        "[&_td]:font-bold [&>tr>*]:border-t [&>tr>*]:border-field-line",
        className,
      )}
      {...props}
    />
  );
};

export type TableRowProps = ClassNamed<ComponentProps<"tr">> & {
  // A selected row writes `data-selected` and takes a wash of Electric Blue at 10 percent, the
  // wash of the current page in the Side bar. It never writes `aria-selected`, which belongs to a
  // grid and not to a plain table: the check box in the row says that it is selected, in words.
  isSelected?: boolean;
};

// One row of the table, with no fill at rest and no stripe. A fill is flat and fills the row from
// one end of its lines to the other, with square ends. A row with `onClick` answers the pointer
// as every row of the system does, in the ink at 10 percent, and only where a pointer can hover;
// a selected row keeps its own wash under the pointer. Such a row only repeats what a control
// inside it does, such as its check box, so the keyboard reaches the same through that control,
// and the caller ignores a press that lands on a control of the row.
export const TableRow = function TableRow({
  className,
  isSelected = false,
  ...props
}: TableRowProps) {
  return (
    <tr
      data-slot="table-row"
      data-selected={isSelected ? "" : undefined}
      data-pressable={props.onClick === undefined ? undefined : ""}
      className={classNames(
        "data-pressable:cursor-pointer data-pressable:not-data-selected:hover:bg-ink/quiet data-selected:bg-electric-blue-ink/quiet",
        className,
      )}
      {...props}
    />
  );
};

// What a heading and a cell share: 12 pixels at each side of the words, so 24 between two columns
// and 12 between the words and each end of the lines. A check box of 20 alone in its column so
// fills a cell of 44, which is its press on a touch screen. One middle line, and one line of
// words, so a name never breaks and a table that needs more room scrolls. A number stands at the
// end of its column.
const baseForCells =
  "relative px-3 text-start align-middle whitespace-nowrap data-number:text-end";

export type PropsForTableCell = ClassNamed<ComponentProps<"td">> & {
  // The cell holds a number: an amount, a count, a percent or the number of an invoice.
  isNumber?: boolean;
};

// A cell of a row, in the body style in the ink, at least 56 pixels tall, with 12 pixels above
// and below its words, so a row of two lines is 64. Its words keep to one line; a cell of running
// words takes `whitespace-normal` from the caller. A number is one designed thing, the same in
// every table: at the end of its column, in tabular figures set a little open so two never touch,
// in the ink at the semi-bold weight, so it reads as data. A date is words, and is no number.
export const TableCell = function TableCell({
  className,
  isNumber = false,
  ...props
}: PropsForTableCell) {
  return (
    <td
      data-slot="table-cell"
      data-number={isNumber ? "" : undefined}
      className={classNames(
        baseForCells,
        "h-14 py-3 text-body text-ink data-number:numeral",
        className,
      )}
      {...props}
    />
  );
};

// A heading of a column: the label style in the muted ink, in capitals, as every label of the
// system reads. A heading of a row is the name of its row: the body style
// at the semi-bold weight, in the ink.
const forScope = {
  col: `${textClasses.capitals} h-12 py-2 text-muted-ink`,
  row: "h-14 py-3 text-body font-semi-bold text-ink",
} as const;

export type TableHeadingProps = ClassNamed<ComponentProps<"th">> & {
  // The order the column is in: it sets `aria-sort`. Left out, the column does not sort.
  sort?: "ascending" | "descending" | "none";
  // With it, the words of the heading stand in a button that asks for the order to change, and
  // the caller sets `sort` to the order it chose. Without it, the words stand alone.
  onSort?: () => void;
  // The column holds numbers, so its heading stands at the end, over them.
  isNumber?: boolean;
};

// A heading, a `th` with `scope="col"`. For the heading of a row set `scope="row"`. A heading
// with `onSort` holds a real button, as tall as the small button, with the touch target of the
// Button. Its mark always stands after the words: at rest two chevrons in the muted ink, one up
// and one down, which say the column sorts; in order, the one chevron of that order in Electric
// Blue, up for ascending and down for descending.
export const TableHeading = function TableHeading({
  className,
  children,
  sort,
  onSort,
  isNumber = false,
  scope = "col",
  ...props
}: TableHeadingProps) {
  const order = sort ?? (onSort === undefined ? undefined : "none");
  return (
    <th
      data-slot="table-heading"
      data-number={isNumber ? "" : undefined}
      scope={scope}
      aria-sort={order}
      className={classNames(
        baseForCells,
        scope === "row" ? forScope.row : forScope.col,
        className,
      )}
      {...props}>
      {onSort === undefined ? (
        children
      ) : (
        <button
          type="button"
          data-slot="table-sort"
          data-sort={order}
          onClick={onSort}
          className={classNames(
            buttonClasses.focus,
            buttonClasses.touch,
            "group/sort -mx-2 inline-flex h-8 items-center gap-1.5 rounded-control px-2 uppercase hover:bg-ink/quiet hover:text-ink focus-visible:outline-offset-focus-in-2 data-[sort=ascending]:text-ink data-[sort=descending]:text-ink",
          )}>
          {children}
          <span
            data-slot="table-sort-mark"
            className="relative size-4 shrink-0 text-muted-ink group-data-[sort=ascending]/sort:text-electric-blue-ink group-data-[sort=descending]/sort:text-electric-blue-ink">
            <IconChevron
              strokeWidth={2}
              className="absolute inset-0.5 size-3 -translate-y-1 -rotate-90 group-data-[sort=ascending]/sort:translate-y-0 group-data-[sort=descending]/sort:hidden"
            />
            <IconChevron
              strokeWidth={2}
              className="absolute inset-0.5 size-3 translate-y-1 rotate-90 group-data-[sort=ascending]/sort:hidden group-data-[sort=descending]/sort:translate-y-0"
            />
          </span>
        </button>
      )}
    </th>
  );
};
