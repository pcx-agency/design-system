// What a Motion icon measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component and the stylesheet draw
// these numbers, and a test holds them together. Sizes and lines are in pixels.
import { iconMeasures } from "./icon-measures.ts";

export const motionIconMeasures = {
  // The least size of a Motion icon, and its size when nothing sets one: the large size of an
  // icon. A Motion icon is never smaller.
  size: iconMeasures.sizes.large,
  // The class of that size, written out in full so Tailwind finds it.
  sizeClass: iconMeasures.classes.large,
  // The line, the line of an icon at the large size, at every size: a larger icon draws no
  // heavier line.
  line: iconMeasures.lines.large,
  // The count of exported parts.
  parts: 1,
} as const;
