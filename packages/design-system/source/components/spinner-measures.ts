// What the Spinner measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes and its drawing, and a test holds the two together, so a number here that the
// component no longer draws fails `pnpm test`. Sizes are in pixels, times in milliseconds, the
// arc in degrees and the track in percent of the strength of the words.
import { layout } from "../../generated/layout.ts";

export const spinnerMeasures = {
  // The unit of space, which the classes of the spinner count in.
  unit: layout.unit,
  // The size of the ring by default.
  size: 16,
  // The sizes the page shows: beside small words, beside the body style and beside a heading.
  sizes: { small: 16, default: 20, large: 24 },
  // The width of the line at the size by default. It grows with the ring, as in the marks, and
  // it is heavier than the line of a mark, so the ring holds its own beside thick words.
  line: 2.5,
  // The radius of the ring. Its line ends close to where the circle of a status mark ends.
  radius: 5.75,
  // The share of the circle the strong arc draws: a third.
  arc: 120,
  // The strength of the track, the full ring under the arc.
  track: 25,
  // The time of one turn.
  turn: 1000,
  // The count of exported parts.
  parts: 1,
} as const;
