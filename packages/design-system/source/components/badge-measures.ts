// What the Badge measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels, times in milliseconds and strengths in percent.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

export const badgeMeasures = {
  // The unit of space, which the classes of the badge count in.
  unit: layout.unit,
  // The heights of each size.
  heights: { default: 24, large: 28 },
  // The room at each side of the words.
  padding: { default: 8, large: 10 },
  // The room on the side of the dot, half a unit less, because the dot carries air in its box.
  beside: { default: 6, large: 8 },
  // The room between the dot and the words.
  gap: { default: 6, large: 8 },
  // The dot before the words.
  dot: 6,
  // The line around the badge.
  line: 1,
  // The line of the outline look: its ink, at this share.
  strength: strengths.line.percent,
  // The wash of the ink: at rest on the soft look and under the pointer on the outline look,
  // then the soft look under the pointer.
  washes: { quiet: strengths.quiet.percent, strong: strengths.strong.percent },
  // How long a badge that is a link or a button takes to change color.
  motion: layout.durations.motion.milliseconds,
  // The press a touch screen takes, each way, on a badge that is a link or a button.
  touch: 44,
} as const;
