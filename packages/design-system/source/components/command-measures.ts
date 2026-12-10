// What the Command measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The row and the label of a group are the
// Menu's, and the dialog moves as the Dialog moves, so their numbers are read from there and
// never written twice. A test holds the numbers of this file to the component. Sizes are in
// pixels and times in milliseconds.
import { strengths } from "../strengths.ts";

import { dialogMeasures } from "./dialog-measures.ts";
import { menuMeasures } from "./menu-measures.ts";

export const measuresForCommand = {
  // The unit of space, which the classes of the command count in.
  unit: menuMeasures.unit,
  // The search field: its height, the room at its start and its end, and the room between the
  // mark and the words.
  input: { height: 48, padding: 16, gap: 8 },
  // The mark of the search field, and the mark at the start of a row, which stands in a column
  // of the same width, as the mark of a row of the Menu.
  icon: menuMeasures.icon,
  // The list: the tallest it stands before it scrolls, and the room around its rows.
  list: { height: 320, padding: 4 },
  // A row and the label of a group, which are the Menu's.
  row: menuMeasures.row,
  label: menuMeasures.label,
  // The wash of the ink under the highlighted row, in percent.
  wash: strengths.quiet.percent,
  // The least room above and under the words that say nothing was found, which stand in the
  // middle of the room under the search.
  empty: 24,
  // The widest the dialog stands. Its top stands one third down the window.
  dialog: { width: 544 },
  // The dialog fades and rises as the Dialog does.
  rise: dialogMeasures.rise,
  motion: dialogMeasures.motion,
  // The count of exported parts.
  parts: 9,
} as const;
