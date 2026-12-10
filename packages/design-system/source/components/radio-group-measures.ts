// What the Radio group measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels, times in milliseconds and strengths in percent.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

export const radioGroupMeasures = {
  // The unit of space, which the classes of the radio group count in.
  unit: layout.unit,
  // The circle of an item, and the dot inside it when it is chosen.
  circle: 20,
  dot: 8,
  // The room between the items of a group.
  gap: 12,
  // The press a touch screen takes, each way.
  touch: 44,
  // The wash under the pointer on a control that is off: its ink, at this share.
  wash: strengths.quiet.percent,
  // How long the item takes to change color.
  motion: layout.durations.motion.milliseconds,
  // The count of exported parts.
  parts: 2,
} as const;
