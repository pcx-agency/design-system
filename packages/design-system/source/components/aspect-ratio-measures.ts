// What the Aspect ratio measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. A ratio is a width by a height, as a
// pair of whole numbers, and the part turns it into the number that CSS takes. A test holds
// the numbers to the part. The one function here decides which ratio the part draws: it stands
// in this file, so a test can run it with real inputs, which a `.tsx` file can't do.
export const aspectRatioMeasures = {
  // The ratio of a box that is given none, or a ratio that is no number above zero.
  ratio: { width: 16, height: 9 },
  // The ratios the page shows, from the wide one to the tall one.
  ratios: {
    wide: { width: 16, height: 9 },
    standard: { width: 4, height: 3 },
    square: { width: 1, height: 1 },
    tall: { width: 3, height: 4 },
  },
  // The count of exported parts.
  parts: 1,
} as const;

// The number CSS takes for a ratio: width over height. A value that is no number above zero,
// such as zero, a negative number, `NaN` or infinity, falls back to the ratio of the measures.
export const ratioFrom = function ratioFrom(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    return value;
  }
  return aspectRatioMeasures.ratio.width / aspectRatioMeasures.ratio.height;
};
