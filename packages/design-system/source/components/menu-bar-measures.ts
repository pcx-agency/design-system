// What the Menu bar measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in
// its classes, and a test holds the two together, so a number here that the component no
// longer draws fails `pnpm test`. Sizes are in pixels and times in milliseconds.
//
// Each menu of the bar is the Menu, so the unit, the panel, the room between the panel and its
// trigger, the room to the edge of the window and the time of its motion are read from the
// Menu's measures, never typed twice.
import { strengths } from "../strengths.ts";

import { menuMeasures } from "./menu-measures.ts";

export const menuBarMeasures = {
  // The unit of space, which the classes of the menu bar count in.
  unit: menuMeasures.unit,
  // A trigger of the bar: its height, and the room at each side of its words.
  trigger: { height: 40, padding: 12 },
  // The room between two triggers, and between two lines of a bar that wraps.
  gap: 4,
  // The wash of the ink under the pointer and while its menu is open, in percent.
  wash: strengths.quiet.percent,
  // The press a touch screen takes on a trigger, each way.
  touch: 44,
  // The panel of a menu, which is the Menu's.
  panel: menuMeasures.panel,
  row: menuMeasures.row,
  // The mark column of a check or a dot, which is the Menu's.
  icon: menuMeasures.icon,
  // The room between the panel and its trigger: the panel stands under the trigger, lined up
  // with its start edge.
  offset: menuMeasures.panel.offset,
  alignOffset: 0,
  // The room between the panel and the edge of the window.
  windowRoom: menuMeasures.windowRoom,
  motion: menuMeasures.motion,
  // The count of exported parts.
  parts: 3,
} as const;
