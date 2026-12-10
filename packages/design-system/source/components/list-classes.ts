// The classes of a list, which the Menu, the Select, the Combo box and the Command share, in a
// file with no "use client": a server component can use them, which it can't do with what a
// client module exports. Each part takes its row, its label, its column of marks and its
// separator from here, so a change to one is a change to all four.

import { buttonClasses } from "./button-classes.ts";
import { textClasses } from "./text-classes.ts";

export const listClasses = {
  // A row is 40 pixels tall on every screen, and has no press nudge. It doesn't grow on a touch
  // screen, because rows stand stacked with no room between them, so a taller target would
  // cover the row beside it. An icon in it is 16 pixels. Its words are in the small style at
  // the semi-bold weight, as a button is. A disabled row takes the disabled look of the button:
  // half as strong, and no pointer. The colors are not here: they are the ink of the row and
  // its highlighted look.
  row: `relative flex h-10 cursor-default items-center gap-2 rounded-control-in-1 px-3 text-small font-semi-bold outline-hidden select-none ${buttonClasses.disabled} [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
  // The colors of an ordinary row at rest: words in the ink, and an icon in the muted ink.
  rowInk: "text-ink [&_svg]:text-muted-ink",
  // The row under the pointer or the keyboard, which is also its focus mark, is one of two
  // looks, and a part picks one by name. The Menu and the Select take the solid field in
  // Electric Blue, whose letters the words and the icon take. The Combo box and the Command
  // take the quiet wash of the ink, because their focus stays in the field above the rows, and
  // that field stays the strongest thing in sight.
  rowSolid:
    "data-highlighted:bg-electric-blue-fill data-highlighted:text-electric-blue-fill-ink data-highlighted:[&_svg]:text-electric-blue-fill-ink",
  rowWash: "data-highlighted:bg-ink/quiet",
  // The heading of a group of rows: a label in capitals in the muted ink, 32 pixels tall.
  label: `flex h-8 items-center px-3 text-muted-ink ${textClasses.capitals}`,
  // The column of the mark at the start of a row: 16 pixels wide, so the words of every row
  // with a mark start on one line, whether the mark shows or not.
  columnMark: "flex size-4 shrink-0 items-center justify-center",
  // A hairline that reaches both edges of the panel, through its padding of 4 pixels, with 4
  // pixels above and below.
  separator: "-mx-1 my-1 h-(--line-hairline) bg-line",
} as const;
