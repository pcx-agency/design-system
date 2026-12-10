// What the Multi-line input measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The multi-line input draws these numbers in
// its classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
import { layout } from "../../generated/layout.ts";

export const multiLineInputMeasures = {
  // The unit of space, which the classes of the multi-line input count in.
  unit: layout.unit,
  // The least height: a few lines, never one.
  startingHeight: 96,
  // The room above the first line and below the last. With the line around the field, the
  // letters start where those of the input do.
  paddingY: 6,
  // How long the line takes to change color, which is the field's.
  motion: layout.durations.motion.milliseconds,
} as const;
