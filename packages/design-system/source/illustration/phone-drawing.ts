// The phone, in Electric Blue. It lies on its back on the platform, its length along i, its top
// at the far end: a slab with its four corners rounded, white on top with a thin edge round its
// screen, light gray on its sides. The screen is dark and shows a simple interface of a few
// bars: a title, a picture, two lines of words and a button, the button in the accent.

import { paper, rectangle, slab, stadium } from "./parts.ts";
import type { Drawing, Paint, Shape } from "./rules.ts";

// The measures of the phone, in units: half its length and half its width, its thickness, the
// radius of its corners, and the bezel, the edge of glass round the screen.
const measures = {
  length: 34,
  width: 16,
  thickness: 2.5,
  corner: 6,
  bezel: 0.5,
} as const;

const { length, width, thickness, corner, bezel } = measures;

// A line of the interface on the screen, with round ends, across it at a place down it, from
// the center of one round end to the other, as wide as twice its radius.
const bar = function bar(
  down: number,
  across: readonly [number, number],
  radius: number,
  fill: Paint,
): Shape {
  return stadium(
    2,
    [down, across[0], thickness],
    [down, across[1], thickness],
    radius,
    fill,
  );
};

export const phone: Drawing = {
  accent: "electric-blue",
  subject: [
    ...slab([-length, length], [-width, width], [0, thickness], corner, paper),
    rectangle(
      [-length + bezel, length - bezel],
      [-width + bezel, width - bezel],
      thickness,
      corner - bezel,
      { fill: paper.deep },
    ),
    bar(-24, [-8.5, 0.5], 1.5, paper.top),
    rectangle([-18, -2], [-10, 10], thickness, 2, { fill: paper.edge }),
    bar(4, [-8.5, 8.5], 1.5, paper.line),
    bar(10, [-8.5, 2.5], 1.5, paper.line),
    bar(20, [-7.5, 7.5], 2.5, { accent: 500 }),
  ],
};
