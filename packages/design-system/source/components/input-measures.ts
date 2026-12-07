// What the Input measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The input draws these numbers in its
// classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
export const inputMeasures = {
  // The unit of space, which the classes of the input count in.
  unit: 4,
  // The heights are the button's.
  heights: { small: 32, default: 40, large: 48 },
  // The room at each side of the letters.
  paddingX: { small: 12, default: 16, large: 20 },
  // The height of a line of letters. The small and the default size take it from their text
  // style. The large size names its own, the line of running text at its size.
  lineHeights: { small: 20, default: 26, large: 28 },
  // The line around the field.
  line: 1,
  // The role of the line at rest: Slate, the color of quiet lines.
  lineRole: "field-line",
  // The least ratio of the line at rest against the ground.
  lineContrast: 3,
  // How long the line takes to change color.
  motion: 140,
} as const;
