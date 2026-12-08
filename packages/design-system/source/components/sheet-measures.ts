// What the Sheet measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels, shares in percent and times in milliseconds.
import { dialogMeasures } from "./dialog-measures.ts";
import { menuMeasures } from "./menu-measures.ts";

export const sheetMeasures = {
  // The unit of space, which the classes count in.
  unit: menuMeasures.unit,
  // A sheet at the left or the right: its share of the width of the window, and its widest.
  width: { share: 75, most: 384 },
  // A sheet at the top or the bottom is never taller than the window less this.
  room: 64,
  // Such a sheet is as wide as the window and at most this wide, in the middle of its edge.
  span: 640,
  // The room inside the sheet, and between its blocks.
  padding: 24,
  gap: 16,
  // The room over the actions, under the last block: the gap and 16 more, as in the Dialog.
  footerRoom: dialogMeasures.footerRoom,
  // The button that closes the sheet is the Dialog's: its size, and its room from the corner.
  close: dialogMeasures.close,
  // The head keeps this clear at its end, for that button.
  closeClearance: dialogMeasures.closeClearance,
  // How far the sheet moves from its edge as it opens and closes, and how long it takes.
  travel: 16,
  motion: menuMeasures.motion,
  // The count of exported parts.
  parts: 8,
} as const;
