// What the Code block measures, as data: the numbers the guidelines page shows. It has no "use
// client", so a page on the server reads it too. The classes of the part draw these numbers,
// and a test holds the two together. Sizes are in pixels.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

export const measuresForCodeBlock = {
  // The unit of space, which the classes count in.
  unit: layout.unit,
  // The room around the code, and around it in the small size: less at the sides and less
  // above and below. A line of the small size stands 44 pixels tall inside the block, so the
  // copy button over its corner keeps its press of 44 pixels on a touch screen.
  padding: 16,
  small: { sides: 12, ends: 12 },
  // The header is as tall as a press on a touch screen, so its button is one.
  header: 44,
  // The hairline around the block, between the header and the code, and over the footer.
  line: 1,
  // The column of the numbers of the lines, the least it is wide, and the room after it.
  numbers: { width: 24, gap: 16 },
  // A line that was added, taken away or picked out takes a wash of its ink at this share, in
  // percent.
  wash: strengths.quiet.percent,
  // Every color of the code reaches this contrast on the ground, and on each wash, in both
  // themes.
  contrast: 4.5,
  // How long the copy button says how the copy went, in milliseconds.
  outcome: 1200,
  // The count of exported parts: ShadCN's eight (the block, its header, title, actions, copy
  // button, code, line and footer) and two of PCX's own, the language and the result of a run.
  parts: 10,
} as const;
