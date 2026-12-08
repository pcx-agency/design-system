import type { ReactNode } from "react";

import { CopyButton } from "./copy-button";
import { Section } from "./section";

// The text under a name keeps the room of its longest wording, so the block never changes
// its height when another part is chosen. The room is counted in lines of the column beside
// the rows, and in one line less where the block stacks and the words run wider.
const note = "mt-3 text-body text-pretty text-muted-ink";
const noteRoom = {
  3: "min-h-[3lh] max-tablet:min-h-[2lh]",
  4: "min-h-[4lh] max-tablet:min-h-[3lh]",
} as const;

// An ink that stays the same in every theme stands on its field, and so does its name.
const nameOn: Partial<Record<string, string>> = {
  "dark-ink": "text-dark-ink",
  "light-ink": "text-light-ink",
};

// The columns of the parts after a name, one for each look. Each column is as wide as its
// widest part, and the room that is left stands between the columns, so the columns line up
// from row to row.
const columnsForLooks = {
  2: "grid-cols-[repeat(2,auto)]",
  3: "grid-cols-[repeat(3,auto)]",
  4: "grid-cols-[repeat(4,auto)]",
  5: "grid-cols-[repeat(5,auto)]",
} as const;

// The looks of a row on a narrow window. Up to four looks fit on one line and wrap as they
// come. Five looks stay a grid: where the row has less than 440 pixels of room, a wrap would
// leave the last look alone on a line of its own, so they stand in three columns there, three
// on the first line and two under them, on shared edges. The row is the container asked.
const looksOnNarrow = {
  2: "max-narrow:flex max-narrow:flex-wrap",
  3: "max-narrow:flex max-narrow:flex-wrap",
  4: "max-narrow:flex max-narrow:flex-wrap",
  5: "max-narrow:justify-items-start @max-[440px]:grid-cols-[repeat(3,auto)]",
} as const satisfies Record<keyof typeof columnsForLooks, string>;

type ColorEntry = { key: string; name: string; field?: string };

// What the head reads out: the color, or the look, that is pointed at or that the keyboard is on.
export type ColorReadout = { name: string; code: string; note: string };

type ColorRowsProps<Entry extends ColorEntry> = {
  id: string;
  title: string;
  text: string;
  colors: readonly Entry[];
  // One for the color, and one more for the look where the part has looks.
  readouts: readonly ColorReadout[];
  // The number of looks, for a part whose looks are wide, such as a button. Its row starts with
  // the name, and the parts follow in a group the name labels. Without it, the parts are small,
  // such as check boxes, and they come first, with the name after them.
  looks?: keyof typeof columnsForLooks;
  // How many lines the longest note of the page takes beside the rows.
  noteLines?: keyof typeof noteRoom;
  // The parts of one row, in the color of the row.
  children: (entry: Entry) => ReactNode;
};

// The section of the colors of a part: one row for each color, and a head that reads out the
// one that is chosen, with the code that sets it. The parts are real, so they answer the
// pointer and the keyboard, and each one tells the page when it is chosen.
export const ColorRows = function ColorRows<Entry extends ColorEntry>({
  id,
  title,
  text,
  colors,
  readouts,
  looks,
  noteLines = 3,
  children,
}: ColorRowsProps<Entry>) {
  return (
    <Section
      id={id}
      title={title}
      text={text}
      isFlush
      head={
        <div className="mt-7 grid gap-5" aria-live="polite">
          {readouts.map((readout) => (
            // The key gives each code its own button, so a copy result never moves to the next one.
            <div key={readout.code} className="dash-top pt-6">
              <div className="grid justify-items-start gap-1">
                <h3 className="text-heading text-ink">{readout.name}</h3>
                <CopyButton code={readout.code} align="start" />
              </div>
              <p className={`${note} ${noteRoom[noteLines]}`}>{readout.note}</p>
            </div>
          ))}
        </div>
      }>
      <ul className="flex grow flex-col" aria-label="Colors">
        {colors.map((entry) => {
          // Where the name labels a group, the group finds it by this ID.
          const nameId = `${id}-${entry.key}`;
          const name = (
            <p
              id={looks === undefined ? undefined : nameId}
              className={`text-small font-semi-bold ${nameOn[entry.key] ?? "text-ink"}`}>
              {entry.name}
            </p>
          );
          return looks === undefined ? (
            <li
              key={entry.key}
              className={`grid grow grid-cols-[104px_minmax(0,1fr)] items-center gap-x-4 border-line px-frame-padding py-4 not-first:border-t ${entry.field ?? ""}`}>
              {children(entry)}
              {name}
            </li>
          ) : (
            <li
              key={entry.key}
              className={`@container grid grow grid-cols-[88px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-line px-frame-padding py-4 not-first:border-t max-narrow:grid-cols-1 max-narrow:py-5 ${entry.field ?? ""}`}>
              {name}
              <div
                role="group"
                aria-labelledby={nameId}
                className={`grid ${columnsForLooks[looks]} items-center justify-between gap-x-2 ${looksOnNarrow[looks]} max-narrow:justify-start max-narrow:gap-2`}>
                {children(entry)}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
};
