// What the Context menu measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The panel and its rows are the Menu's, so
// their numbers are read from the Menu's data and never written twice. A test holds the numbers
// of this file to the component. Sizes are in pixels and times in milliseconds.
import { menuMeasures } from "./menu-measures.ts";

export const contextMenuMeasures = {
  // The unit of space, which the classes count in.
  unit: menuMeasures.unit,
  // The panel and its row, which are the Menu's.
  row: menuMeasures.row,
  panel: menuMeasures.panel,
  windowRoom: menuMeasures.windowRoom,
  motion: menuMeasures.motion,
  // The room between the pointer and the panel. The panel starts at the point that was pressed,
  // so the pointer stands on its corner.
  pointerOffset: 0,
  // How long a finger rests on a touch screen before the menu opens (Base UI's own time), and
  // how far the finger may move before the press is given up.
  longPress: 500,
  longPressMove: 10,
  // The count of exported parts.
  parts: 3,
} as const;
