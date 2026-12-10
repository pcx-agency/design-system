// What the Table measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels and strengths in percent.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

import { buttonMeasures } from "./button-measures.ts";

export const tableMeasures = {
  // The unit of space, which the classes of the table count in.
  unit: layout.unit,
  row: {
    // The height of a row of one line, which holds an Avatar of 32 as well. A row grows where a
    // cell holds two lines.
    height: 56,
    // The height of a row of two lines, such as a name over a role, or an Avatar of 40.
    double: 64,
    // The room above and below the words of a cell, and of a heading of a row.
    padding: 12,
  },
  heading: {
    // The height of the row of headings, which holds the sort button of the small size.
    height: 48,
    // The room above and below a heading of a column.
    padding: 8,
  },
  // The room at each side of the words of a cell: 24 between two columns, and 12 between the
  // words and each end of the lines, so the fill of a row never touches the words.
  side: 12,
  gap: 24,
  // The width of every line of the table: under the head, above the foot and between two rows.
  line: 1,
  // The wash of Electric Blue under a selected row, as under the current page of the Side bar.
  wash: strengths.quiet.percent,
  // The wash of the ink under a row that answers the pointer, as under a row of the Side bar.
  hover: strengths.quiet.percent,
  // The quiet line between two rows: Slate at 24 percent. The line of the head is Slate in full.
  quiet: 24,
  sort: {
    // The button of a heading that sorts, as tall as the small button.
    height: buttonMeasures.heights.small,
    // The mark after the words: two chevrons at rest, the one of the order in force.
    icon: 16,
    // How far each chevron of 12 pixels stands from the middle of the mark at rest.
    offset: 4,
    // The room between the words and the mark.
    gap: 6,
  },
  // The press a person can make on a touch screen.
  touch: buttonMeasures.touch,
  // The count of exported parts.
  parts: 8,
} as const;
