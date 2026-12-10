// What the Slider measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The slider draws these numbers in its
// classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
import { layout } from "../../generated/layout.ts";

export const sliderMeasures = {
  // The unit of space, which the classes of the slider count in.
  unit: layout.unit,
  thumb: 20,
  // The box of the slider is as high as the thumb when it is horizontal, and as wide when
  // vertical, so a label above it never touches the thumb.
  box: 20,
  // The press on a touch screen.
  touch: 44,
  // The least height of a vertical slider.
  minimumHeight: 160,
  track: {
    // How thick the track is.
    thickness: 4,
    // The empty part of a color of the theme: the quiet line of the system.
    role: "line",
    // An ink that stays the same in every theme draws the empty part from itself, at this
    // share in percent.
    share: 20,
    // The least contrast of the filled part against the empty part, in every color, in an
    // error too, and in both themes. The empty part needs none against the ground: the thumb
    // shows the value.
    contrast: 3,
  },
  // How long the thumb takes to change color.
  motion: layout.durations.motion.milliseconds,
} as const;
