import { menuMeasures } from "./menu-measures.ts";

// What the Trail measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels and times in milliseconds.
export const measuresForTrail = {
  // The unit of space, which the classes of the trail count in.
  unit: menuMeasures.unit,
  // The room between the steps of a trail, and between its lines when it wraps.
  gap: { across: 8, down: 4 },
  // The room between the lines of a wrapped trail on a touch screen: with the height of a step
  // it makes the 44 pixels of the unseen box, so the boxes of two lines never overlap.
  rowTouch: 24,
  // The height of a step, which is also the box of the ellipsis.
  step: 20,
  // The marks of the trail: the dots of the ellipsis.
  icon: 16,
  // How long a link takes to change color.
  motion: menuMeasures.motion,
  // The press a touch screen takes, each way.
  touch: 44,
  // The count of exported parts.
  parts: 7,
} as const;
