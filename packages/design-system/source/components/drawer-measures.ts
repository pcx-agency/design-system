// What the Drawer measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels, shares in percent and times in milliseconds.
import { layout } from "../../generated/layout.ts";

import { menuMeasures } from "./menu-measures.ts";
import { sheetMeasures } from "./sheet-measures.ts";

export const drawerMeasures = {
  // The unit of space, which the classes count in.
  unit: menuMeasures.unit,
  // The drawer stands at the same edges as the Sheet, so it takes its sizes from it: at the left
  // or the right, its share of the width of the window and its widest; at the top or the
  // bottom, the window less this.
  width: sheetMeasures.width,
  room: sheetMeasures.room,
  // A drawer at the top or the bottom is as wide as the Sheet there: the window, at most this.
  span: sheetMeasures.span,
  // The room inside the drawer, and between its blocks.
  padding: sheetMeasures.padding,
  gap: sheetMeasures.gap,
  // The room over the actions, under the last block: the gap and 16 more, as in the Sheet.
  footerRoom: sheetMeasures.footerRoom,
  // The handle, a short line at the edge that faces the page, and the band it stands in. The
  // band and the room of the body beside it make the room of that edge: 16 and 8, which is 24.
  handle: { width: 32, height: 4, band: 16 },
  // The room the body keeps beside the band, inside its scroll box, so the focus outline of a
  // first or a last element is never cut off.
  bodyRoom: 8,
  // The band of the ground beyond the edge of the window, under a drag past the open place.
  bleed: 48,
  // The time the drawer takes to slide its own length. A swipe makes it shorter, down to a
  // tenth of it, as Base UI scales it by the strength of the swipe.
  slide: layout.durations.slide.milliseconds,
  // The time the scrim takes to appear, which is the time of every layer.
  motion: menuMeasures.motion,
  // The count of exported parts.
  parts: 8,
} as const;
