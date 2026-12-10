// What the Toggle measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels, times in milliseconds and strengths in percent.
// The sizes are the button's, so they are read from the Button's data.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

import { buttonMeasures } from "./button-measures.ts";

export const toggleMeasures = {
  // The unit of space, which the classes of the toggle count in.
  unit: buttonMeasures.unit,
  // The heights, the room at the sides, beside an icon and between an icon and the words, and
  // the icon of each size, which are the button's, so a toggle stands beside a button.
  heights: buttonMeasures.heights,
  padding: buttonMeasures.padding,
  beside: buttonMeasures.beside,
  gap: buttonMeasures.gap,
  icon: buttonMeasures.icon,
  // The line around the toggle.
  line: 1,
  // The line of the outline look: its ink, at this share.
  strength: strengths.line.percent,
  // The wash under the pointer on a toggle that is off: its ink, at this share.
  wash: strengths.quiet.percent,
  // A fixed ink draws its quiet letters from itself, at this share.
  quiet: 72,
  // How far the toggle moves down while it is pressed.
  nudge: 1,
  // How long the toggle takes to change color.
  motion: layout.durations.motion.milliseconds,
  // The press a touch screen takes, each way.
  touch: 44,
} as const;
