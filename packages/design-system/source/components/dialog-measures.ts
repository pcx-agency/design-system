// What the Dialog measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels and times in milliseconds.
import { layout } from "../../generated/layout.ts";

import { buttonMeasures } from "./button-measures.ts";
import { menuMeasures } from "./menu-measures.ts";

export const dialogMeasures = {
  // The unit of space, which the classes of the dialog count in.
  unit: menuMeasures.unit,
  // The widest the dialog stands, by width: one short choice or one field, a form, and a list
  // or content in two columns. The large one is the span of a Sheet from the top or the bottom.
  widths: { small: 384, default: 448, large: 640 },
  // The room between the dialog and each edge of the window, which is also the least room it
  // keeps there on a phone.
  windowRoom: 16,
  // The room inside the dialog, and between its blocks.
  padding: 24,
  gap: 16,
  // The room between the name and the words under it.
  headerGap: 8,
  // The room between two actions.
  footerGap: 8,
  // The room above the actions: the gap between the blocks and 16 more.
  footerRoom: 32,
  // The body, which scrolls: the room between its lines and its words, and how far inside it
  // its focus outline is drawn.
  body: { padding: 16, focusInset: layout.focus.insets["2"].pixels },
  // The button that closes it: its height, and its room from the top and the end corner.
  close: { size: buttonMeasures.heights.small, room: 12 },
  // The room kept at the end of the head, so a long name never runs under the close button.
  closeClearance: 32,
  // The move, which is a rise.
  rise: 4,
  motion: menuMeasures.motion,
  // The count of exported parts.
  parts: 9,
} as const;
