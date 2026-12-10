// What the Switch measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels, times in milliseconds and strengths in percent.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

export const measuresForSwitch = {
  // The unit of space, which the classes of the switch count in.
  unit: layout.unit,
  // The track.
  width: 40,
  height: 24,
  // The line of the track, and the room between that line and the thumb.
  line: 1,
  room: 3,
  // The thumb, and how far it moves to the end.
  thumb: 16,
  travel: 16,
  // How long the thumb slides.
  motion: layout.durations.motion.milliseconds,
  // The press a touch screen takes, each way.
  touch: 44,
  // The wash under the pointer on a control that is off: its ink, at this share.
  wash: strengths.quiet.percent,
} as const;
