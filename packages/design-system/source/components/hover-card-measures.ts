// What the Hover card measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
// What the Hover card shares with the Menu, the panel, is read from the Menu's data. The two
// delays are Base UI's own, and a test reads them from its code.
import { menuMeasures } from "./menu-measures.ts";

export const measuresForHoverCard = {
  // The unit of space, which the classes count in.
  unit: menuMeasures.unit,
  // The width of the panel, which is fixed: its words wrap inside it.
  width: 256,
  // The room inside the panel.
  padding: 16,
  // The room between the panel and its trigger.
  offset: menuMeasures.panel.offset,
  // The room between the panel and the edge of the window.
  windowRoom: menuMeasures.windowRoom,
  // The blur and the wash of the panel, which are the Menu's.
  blur: menuMeasures.panel.blur,
  wash: menuMeasures.panel.wash,
  motion: menuMeasures.motion,
  // How far the card moves in from its link: one unit, the `translate-1` of the layers.
  move: menuMeasures.unit,
  // How long the pointer rests on the link before the card opens, and how long the card
  // stays after the pointer leaves. A link that takes the keyboard focus opens it after the same
  // delay.
  delay: 600,
  closing: 300,
  // The count of exported parts.
  parts: 3,
} as const;
