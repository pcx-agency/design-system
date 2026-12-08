// What the Hint measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
// The delays are Base UI's own, and a test reads them from its code.
import { menuMeasures } from "./menu-measures.ts";

export const hintMeasures = {
  // The unit of space, which the classes count in.
  unit: menuMeasures.unit,
  // The height of a hint of one line: the line of the small style and the room above and
  // below it.
  height: 32,
  line: 20,
  padding: { block: 6, inline: 12 },
  // The widest a hint grows before its words wrap.
  width: 320,
  // The room between the hint and its trigger.
  offset: menuMeasures.panel.offset,
  // The room between the hint and the edge of the window.
  windowRoom: menuMeasures.windowRoom,
  motion: menuMeasures.motion,
  // How far the hint moves in from its trigger: one unit, the `translate-1` of the layers.
  move: menuMeasures.unit,
  // The contrast of the letters on the field, at least, in both themes.
  contrast: 7,
  // How long the pointer rests on the trigger before the hint opens, and how long it
  // stays after the pointer leaves. A trigger that takes the keyboard focus opens it at once.
  delay: 600,
  closing: 0,
  // Once one hint has shown, another opens with no delay if it comes within this time.
  group: 400,
  // The count of exported parts.
  parts: 4,
} as const;
