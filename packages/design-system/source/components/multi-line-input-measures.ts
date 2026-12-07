// What the Multi-line input measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The multi-line input draws these numbers in
// its classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
export const multiLineInputMeasures = {
  // The unit of space, which the classes of the multi-line input count in.
  unit: 4,
  // The least height of each size: a few lines, never one.
  startingHeights: { small: 80, default: 96, large: 112 },
  // The room above the first line and below the last. With the line around the field, the
  // letters start where those of the input do.
  paddingY: { small: 6, default: 6, large: 10 },
  // How long the line takes to change color, which is the field's.
  motion: 140,
} as const;
