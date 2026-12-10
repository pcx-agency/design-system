// What the Progress measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The progress draws these numbers in its
// classes, and a test holds the two together, so a number here that the progress no longer
// draws fails `pnpm test`. Sizes are in pixels, times in milliseconds and shares in percent.
import { layout } from "../../generated/layout.ts";

export const progressMeasures = {
  // The unit of space, which the classes of the progress count in.
  unit: layout.unit,
  track: {
    // How thick the track and the indicator are: the track of the Slider, without a thumb.
    thickness: 4,
    // The empty part of a color of the theme: the quiet line of the system.
    role: "line",
    // An ink that stays the same in every theme draws the empty part from itself, at this
    // share in percent.
    share: 20,
    // The least contrast of the indicator against the empty part, in every color and both
    // themes, and of the indicator against the ground. The empty part needs none against the
    // ground: the indicator shows how far the work is.
    contrast: 3,
  },
  // The room between the words above the track and the track.
  gap: 8,
  // The block of a progress with no known end is this many parts of its track wide: one of
  // three.
  unknown: { parts: 3, width: 1 },
  // How long the width of the indicator takes to change, in milliseconds.
  motion: layout.durations.motion.milliseconds,
  // How long the block of an unknown end takes to cross the track, in milliseconds. It is
  // written in `components.css`, and a test holds the two together.
  slide: 1600,
  // The count of exported parts.
  parts: 3,
} as const;
