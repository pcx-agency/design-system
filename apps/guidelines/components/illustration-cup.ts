import type { Drawing } from "@pcx-agency/design-system/illustration";
import {
  band,
  circle,
  handle,
  paper,
} from "@pcx-agency/design-system/illustration/parts";

// A cup of coffee: its wall in two tones of
// paper, its rim, the coffee in the accent,
// and its handle.
const wall = [paper.right, paper.left] as const;
const rim = { fill: paper.top };
const coffee = { fill: { accent: 700 } } as const;

export const cup: Drawing = {
  accent: "electric-blue",
  subject: [
    ...band(2, [-6, 0, 0], 32, 20, wall),
    circle(2, [-6, 0, 32], 20, rim),
    circle(2, [-6, 0, 32], 18, coffee),
    ...handle([14, 0, 16], 12, 8, 2),
  ],
};
