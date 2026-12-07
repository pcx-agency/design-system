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
  // A field with its label, its hint and its message.
  "field": "grid-cols-[minmax(0,20rem)_minmax(0,1fr)_auto]",
  // An input, a multi-line input, an input group or a slider, and the sizes of a field.
  "field-large": "grid-cols-[minmax(0,24rem)_minmax(0,1fr)_auto]",
} as const;

export type RowWidth = keyof typeof columns;

// An empty line in the text style of the name: a space of no width. The row lines up the first
// baseline of each of its cells, so this line stands level with the first line of the name,
// and what is centered on it is centered on that line too, however tall it is and however many
// lines the name takes.
const Strut = function Strut({ line }: { line: string }) {
  return (
    <span className={`w-0 ${line}`} aria-hidden="true">
      {"\u200B"}
    </span>
  );
};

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
  // A measure at the end of the row, such as a height, with the code under it.
  value?: string;
  // The label of a field, over its control. The control stays level with the name.
  above?: ReactNode;
  // Under the control: the message of a field, or a second control too wide to stand beside
  // the first.
  belowControl?: ReactNode;
  // Under the description: the message of a small control.
  belowDescription?: ReactNode;
  // True when the control only pictures a state, so a screen reader passes it by. What stands
  // under the control is still read.
  isPicture?: boolean;
  // For a control much taller than a line, such as a multi-line input or a card: the name
  // starts at the top, level with the top of the control.
  isTall?: boolean;
  // Below the narrow width the control stays beside the name, and the end moves under the
  // name. For a control as small as a line.
  isKeptBeside?: boolean;
  // The control. Where two fit side by side, both stand on the line of the name.
  children: ReactNode;
};

// One row of a list: a control, its name with what it means, and a code or a measure at the
// end. The middle of the control, the middle of the first line of the name and the middle of
// the end stand on one line, whatever the height of the control. Below the narrow width the
// three stand one under another. Every list of states, statuses, sizes and kinds is built from
// this, so no page places a control beside its words by hand.
export const Row = function Row({
  width,
  name,
  description,
  level = 3,
  code,
  value,
  above,
  belowControl,
  belowDescription,
  isPicture = false,
  isTall = false,
  isKeptBeside = false,
  children,
}: RowProps) {
  const Heading = level === 4 ? "h4" : "h3";
  // With a label over the control, the label takes a row of its own, and the rest the next.
  const second = above ? "narrow:row-start-2" : "";
  const end = isKeptBeside ? "max-narrow:col-start-2" : "";
  // With nothing at the end, the name takes the room of the end too.
  const hasEnd = value !== undefined || code !== undefined;
  // The line the control is centered on: the first line of what stands beside it.
  const line = name === undefined ? "text-small" : "text-heading";
  return (
    <li
      className={`grid ${columns[width]} ${isKeptBeside ? "max-narrow:grid-cols-[64px_minmax(0,1fr)] max-narrow:gap-x-6" : "max-narrow:grid-cols-1"} ${isTall ? "items-start" : "items-baseline"} gap-x-8 gap-y-4 py-7 first:pt-0 last:pb-0`}>
      {/* The label stands as close to its control as a stacked field puts it. */}
      {above ? <div className="-mb-2 grid">{above}</div> : null}
      <div className={second}>
        <div className="flex items-center" aria-hidden={isPicture || undefined}>
          <Strut line={line} />
          <div className="flex min-w-0 grow items-center gap-3">{children}</div>
        </div>
        {belowControl}
      </div>
      <div className={`${second} ${hasEnd ? "" : "narrow:col-span-2"}`}>
        {name === undefined ? null : (
          <Heading className="text-heading text-ink">{name}</Heading>
        )}
        <p
          className={`text-small text-muted-ink ${name === undefined ? "" : "mt-1"}`}>
          {description}
        </p>
        {belowDescription}
      </div>
      {value === undefined ? null : (
        <div
          className={`grid justify-items-end gap-1 max-narrow:justify-items-start ${second} ${end}`}>
          <p className="text-heading text-ink tabular-nums">{value}</p>
          {code === undefined ? null : (
            <div className="flex max-narrow:-ml-2">
              <CopyButton code={code} align="right" />
            </div>
          )}
        </div>
      )}
      {value === undefined && code !== undefined ? (
        // Where the code moves under the name, it lines up with it on the left.
        <div className={`flex items-center max-narrow:-ml-2 ${second} ${end}`}>
          <Strut line={line} />
          <CopyButton code={code} align="right" />
        </div>
      ) : null}
    </li>
  );
};
