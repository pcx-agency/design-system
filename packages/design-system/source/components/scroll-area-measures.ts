import { layout } from "../../generated/layout.ts";

import { menuMeasures } from "./menu-measures.ts";

// What the Scroll area measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels and times in milliseconds.
export const measuresForScroll = {
  // The unit of space, which the classes of the scroll area count in.
  unit: menuMeasures.unit,
  // The room inside the frame, around the content.
  room: 24,
  // The lane of a bar at the inner edge of the frame, and the room around its thumb inside it.
  bar: { width: 12, padding: 4 },
  // The thumb: a line this thick with round ends. Base UI never draws it shorter than its
  // minimum, whatever the length of the content.
  thumb: { width: 4, minimum: 16 },
  // How far the focus outline stands outside the frame of the area: the Button's own room.
  focusOffset: layout.focus.offset,
  // How long the thumb takes to change color.
  motion: menuMeasures.motion,
  // The count of exported parts.
  parts: 2,
} as const;
