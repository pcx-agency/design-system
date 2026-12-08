// What the Pop-up measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
// What the Pop-up shares with the Menu, the panel, is read from the Menu's data.
import { menuMeasures } from "./menu-measures.ts";

export const popUpMeasures = {
  // The unit of space, which the classes count in.
  unit: menuMeasures.unit,
  // The width of the panel, which is fixed: its words wrap inside it.
  width: 288,
  // The room inside the panel, and between its blocks.
  padding: 16,
  gap: 12,
  // The room between the title and the words under it.
  header: 4,
  // The room between the panel and its trigger.
  offset: menuMeasures.panel.offset,
  // The room between the panel and the edge of the window.
  windowRoom: menuMeasures.windowRoom,
  // The blur and the wash of the panel, which are the Menu's.
  blur: menuMeasures.panel.blur,
  wash: menuMeasures.panel.wash,
  motion: menuMeasures.motion,
  // How far the panel moves in from its trigger: one unit, the `translate-1` of the layers.
  move: menuMeasures.unit,
  // The count of exported parts.
  parts: 7,
} as const;
