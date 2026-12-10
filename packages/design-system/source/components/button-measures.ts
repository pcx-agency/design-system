// What the Button measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels, times in milliseconds and strengths in percent.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

export const buttonMeasures = {
  // The unit of space, which the classes of the button count in.
  unit: layout.unit,
  // The heights of each size, which a toggle takes too, and a field takes the default one. A
  // button with only an icon is a square of the same height.
  heights: { small: 32, default: 40, large: 48 },
  // The room at each side of the words.
  padding: { small: 12, default: 20, large: 24 },
  // The room on the side of an icon, one unit less, because an icon carries air in its box.
  beside: { small: 8, default: 16, large: 20 },
  // The room between an icon and the words.
  gap: { small: 6, default: 8, large: 10 },
  // The icon, which grows with the button.
  icon: { small: 16, default: 18, large: 20 },
  // The line around the button.
  line: 1,
  // The line of the outline look: its ink, at this share.
  strength: strengths.line.percent,
  // The wash of the ink: under the pointer on a quiet look and at rest on the secondary look,
  // then the secondary look under the pointer.
  washes: { quiet: strengths.quiet.percent, strong: strengths.strong.percent },
  // How far the button moves down while it is pressed.
  nudge: 1,
  // How long the button takes to change color.
  motion: layout.durations.motion.milliseconds,
  // The press a touch screen takes, each way.
  touch: 44,
} as const;
