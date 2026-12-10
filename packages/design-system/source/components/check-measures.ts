// What the Check box measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels, times in milliseconds and strengths in percent.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

export const measuresForCheck = {
  // The unit of space, which the classes of the check box count in.
  unit: layout.unit,
  // The box, and the mark inside it: a check of this size at this stroke.
  box: 20,
  mark: 16,
  stroke: 2,
  // The dash of the indeterminate box.
  dash: { width: 10, height: 2 },
  // The press a touch screen takes, each way.
  touch: 44,
  // The wash under the pointer on a control that is off: its ink, at this share.
  wash: strengths.quiet.percent,
  // How long the box takes to change color.
  motion: layout.durations.motion.milliseconds,
} as const;
