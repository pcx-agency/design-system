// What the Native select measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
// What it shares with the field is read from the Input's data.
import { inputMeasures } from "./input-measures.ts";

export const nativeSelectMeasures = {
  unit: inputMeasures.unit,
  // The heights of the select, which are the button's and the input's.
  heights: inputMeasures.heights,
  // The chevron.
  icon: 16,
  // Where the chevron stands from the end of the select.
  chevronEnd: { small: 8, default: 12, large: 16 },
  padding: {
    // The room at the start of the select, which is the field's.
    start: inputMeasures.paddingX,
    // The room at the end of the select for the chevron.
    end: { small: 32, default: 40, large: 44 },
  },
  // The role of the line at rest, which is the field's.
  lineRole: inputMeasures.lineRole,
  // How long the line takes to change color, which is the field's.
  motion: inputMeasures.motion,
  // The count of exported parts.
  parts: 3,
} as const;
