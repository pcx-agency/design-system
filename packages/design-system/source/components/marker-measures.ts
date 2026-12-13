// What the Marker measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Every room of a marker is in em, a share of the size of the type it
// marks, so it grows with that type. Lines are in pixels and strengths in percent.
import { strengths } from "../strengths.ts";

export const markerMeasures = {
  // The dashed line around the words.
  line: 1,
  // The wash behind the words: the fill of the color, or the ink of Deep Tech Purple, at this
  // share.
  wash: strengths.strong.percent,
  // A marker in running text: the room at each side of the words, and above and below them.
  running: { sides: 0.2, ends: 0.04 },
  // A tight marker: the room at each side, above and below, its corners and the height of its
  // line, as a share of the size of the type.
  tight: { sides: 0.14, top: 0.04, bottom: 0.06, corner: 0.14, leading: 0.98 },
  // A square marker: its side and its corners.
  square: { side: 1.2, corner: 0.12 },
  // The room between a marker and a mark of punctuation straight after it.
  punctuation: 0.08,
  // A phrase shorter than this, in characters, keeps to one line with its punctuation.
  shortPhrase: 24,
} as const;
