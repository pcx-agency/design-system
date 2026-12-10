// What the Input measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The input draws these numbers in its
// classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
import { layout } from "../../generated/layout.ts";

export const inputMeasures = {
  // The unit of space, which the classes of the input count in.
  unit: layout.unit,
  // The height, which is the height of the default button.
  height: 40,
  // The room at each side of the letters.
  paddingX: 16,
  // The height of a line of letters, which comes from the text style of the letters.
  lineHeight: 26,
  // The line around the field.
  line: 1,
  // The role of the line at rest: Slate, the color of quiet lines.
  lineRole: "field-line",
  // The least ratio of the line at rest against the ground.
  lineContrast: 3,
  // How long the line takes to change color.
  motion: layout.durations.motion.milliseconds,
} as const;
