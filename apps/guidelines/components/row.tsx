import type { ReactNode } from "react";

import { CopyButton } from "./copy-button";

// The first column of a row, as wide as what stands in it. A field takes up to its width and
// gives way where the row is narrower. Each step is written out in full, so Tailwind finds it.
const columns = {
  // A check box, a radio or a switch.
  "small": "grid-cols-[72px_minmax(0,1fr)_auto]",
  // A line, or a part as small.
  "medium": "grid-cols-[96px_minmax(0,1fr)_auto]",
  // A button or a toggle.
  "large": "grid-cols-[144px_minmax(0,1fr)_auto]",
  // A select or a native select.
  "field-small": "grid-cols-[minmax(0,18rem)_minmax(0,1fr)_auto]",
  // A field with its label, its description and its message.
  "field": "grid-cols-[minmax(0,20rem)_minmax(0,1fr)_auto]",
  // An input, a multi-line input, an input group or a slider.
  "field-large": "grid-cols-[minmax(0,24rem)_minmax(0,1fr)_auto]",
  // A panel held open for a picture, such as a menu, which is too small to fill a line of its
  // own: it stands in the middle of this column, with its words beside it.
  "panel": "grid-cols-[minmax(0,25rem)_minmax(0,1fr)_auto]",
  // A surface, such as a dialog or a panel, or an item as wide as the block, such as an item
  // of an accordion. The control stands on a line of its own across the row, in the middle of
  // it unless it stretches, and its words stand under it.
  "full": "grid-cols-[minmax(0,1fr)_auto]",
} as const;

export type RowWidth = keyof typeof columns;

// Beside a field or a panel, the words would be left with too little room for a code at the
// end of the row too, and would break into lines of three or four words. So the code of such
// a row stands under its description.
const codeBelowWidths: readonly RowWidth[] = [
  "field-small",
  "field",
  "field-large",
  "panel",
];

type RowProps = {
  width: RowWidth;
  // Left out where the control names itself, such as a button with its look written on it.
  // The description then stands on the line of the control.
  name?: string;
  description: ReactNode;
  // Four under a sub-heading, so the levels of the headings hold.
  level?: 3 | 4;
  // A code to copy, at the end of the row.
  code?: string;
  // True for a code longer than a line of a phone, which breaks at a space there.
  isCodeWrapping?: boolean;
  // A measure at the end of the row, such as a height, with the code under it.
  value?: string;
  // The label of a field, over its control.
  above?: ReactNode;
  // Under the control: the message of a field, or a second control too wide to stand beside
  // the first.
  belowControl?: ReactNode;
  // Under the description: the message of a small control.
  belowDescription?: ReactNode;
  // True when the control only pictures a state, so a screen reader passes it by. What stands
  // under the control is still read.
  isPicture?: boolean;
  // Below the narrow width the control stays beside the name, and the end moves under the
  // name. For a control as small as a line.
  isKeptBeside?: boolean;
  // The control. Where two fit side by side, both stand on one line.
  children: ReactNode;
};

// One row of a list: a control, its name with what it means, and a code or a measure at the
// end. The three are centered on one line, the middle of the row, whatever the height of each:
// a small control stands in the middle of its words, and words stand in the middle of a tall
// control. Below the narrow width the three stand one under another. Every list of states,
// statuses, sizes and kinds is built from this, so no page places a control beside its words by
// hand. Every row of one list takes the same width, so the names stand in one line down the
// list, and a control fills its column: a list picks the width that fits its widest control,
// `panel` where that is a small panel held open, or `full` where it is a surface.
export const Row = function Row({
  width,
  name,
  description,
  level = 3,
  code,
  isCodeWrapping = false,
  value,
  above,
  belowControl,
  belowDescription,
  isPicture = false,
  isKeptBeside = false,
  children,
}: RowProps) {
  const Heading = level === 4 ? "h4" : "h3";
  const isFull = width === "full";
  // A surface or a panel stands in the middle of its room.
  const isCentered = isFull || width === "panel";
  const end = isKeptBeside ? "max-narrow:col-start-2" : "";
  // The code of a row with a field stands under the description, unless a measure holds the end.
  const isCodeBelow =
    codeBelowWidths.includes(width) &&
    value === undefined &&
    code !== undefined;
  // With nothing at the end, the name takes the room of the end too.
  const hasEnd = !isCodeBelow && (value !== undefined || code !== undefined);
  // Between the tablet and the laptop widths, a row beside a field or a panel leaves its words
  // too little room, so its three parts stand one under another, as below the narrow width.
  const isTabletStack = codeBelowWidths.includes(width);
  const stacked = isTabletStack ? "tablet:max-laptop:grid-cols-1" : "";
  return (
    <li
      className={`grid ${columns[width]} ${isKeptBeside ? "max-narrow:grid-cols-[64px_minmax(0,1fr)] max-narrow:gap-x-6" : "max-narrow:grid-cols-1"} ${stacked} items-center gap-x-8 ${isFull ? "gap-y-6" : "gap-y-5"} py-7 first:pt-0 last:pb-0`}>
      <div className={isFull ? "col-span-full" : ""}>
        {/* The label stands as close to its control as a stacked field puts it. */}
        {above ? <div className="mb-2 grid">{above}</div> : null}
        {/* A picture is inert: it takes no focus and no press, and a screen reader passes it
            by. `aria-hidden` says the same to a browser too old to know `inert`. */}
        <div
          className={`flex min-w-0 items-center gap-3 ${isCentered ? "justify-center" : ""}`}
          inert={isPicture || undefined}
          aria-hidden={isPicture || undefined}>
          {children}
        </div>
        {belowControl}
      </div>
      <div
        className={`${hasEnd ? "" : "narrow:col-span-2"} ${isTabletStack ? "tablet:max-laptop:col-span-1" : ""}`}>
        {name === undefined ? null : (
          <Heading className="text-heading text-ink">{name}</Heading>
        )}
        <p
          className={`text-reading text-pretty text-muted-ink ${name === undefined ? "" : "mt-1"}`}>
          {description}
        </p>
        {belowDescription}
        {isCodeBelow ? (
          <div className="mt-3 flex">
            <CopyButton code={code} align="start" isWrapping={isCodeWrapping} />
          </div>
        ) : null}
      </div>
      {value === undefined ? null : (
        <div
          className={`grid justify-items-end gap-1 max-narrow:justify-items-start ${isTabletStack ? "tablet:max-laptop:justify-items-start" : ""} ${end}`}>
          <p className="text-heading numeral text-ink">{value}</p>
          {code === undefined ? null : (
            <div className="flex max-narrow:-ml-2">
              <CopyButton code={code} align="row" isWrapping={isCodeWrapping} />
            </div>
          )}
        </div>
      )}
      {value === undefined && code !== undefined && !isCodeBelow ? (
        // Where the code moves under the name, it lines up with it on the left.
        <div className={`flex max-narrow:-ml-2 ${end}`}>
          <CopyButton code={code} align="row" isWrapping={isCodeWrapping} />
        </div>
      ) : null}
    </li>
  );
};
