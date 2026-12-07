// What the Separator measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers through
// the tokens of the line, and a test holds the two together, so a number here that the tokens
// no longer give fails `pnpm test`. Sizes are in pixels.
export const separatorMeasures = {
  // The hairline, from the token of the line.
  line: 1,
  // One dash with the air after it, from the token of the dash. Half of it is the dash.
  dash: 6,
  // The count of directions, and of looks: a line, a strong line and a dash.
  directions: 2,
  looks: 3,
} as const;
