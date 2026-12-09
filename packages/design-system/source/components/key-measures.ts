// What the Key measures, as data: the numbers the guidelines page shows. It has no "use client",
// so a page on the server reads it too. The component draws these numbers in its classes, and a
// test holds the two together, so a number here that the Key no longer draws fails `pnpm test`.
// Sizes are in pixels.
import { menuMeasures } from "./menu-measures.ts";

export const keyMeasures = {
  // The unit of space, which the classes count in.
  unit: menuMeasures.unit,
  // The height of a key, and the least it is wide. A key of one letter is a square.
  height: 24,
  width: 24,
  // The room between the edge of a key and its sign, at each side.
  padding: 6,
  // The hairline around a key.
  line: 1,
  // The corner: the corner of a control less two units, because the corner of a control itself
  // is half the height of a key, and would draw a pill.
  radius: 4,
  // The room between two keys of a group.
  gap: 4,
  // A sign is drawn in the box of an icon, on its grid of 16, with the stroke of the icons. The
  // box gives back 4 pixels at each side, so a key of one sign is a square.
  sign: { box: 16, stroke: 1.5, giveBack: 4, count: 12 },
  // The contrast of the letters on the ground, and of the line on the dark field of a hint,
  // at least, in both themes.
  contrast: { letters: 4.5, line: 3 },
  // The count of exported parts.
  parts: 2,
} as const;
