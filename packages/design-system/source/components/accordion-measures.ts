// What the Accordion measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
import { layout } from "../../generated/layout.ts";

import { menuMeasures } from "./menu-measures.ts";

export const accordionMeasures = {
  // The unit of space, which the classes count in.
  unit: menuMeasures.unit,
  trigger: {
    // The least height of a trigger: one line of the sub-heading style (24) and 16 above and below.
    height: 56,
    padding: 16,
    // The room between the words and the chevron.
    gap: 16,
  },
  // How far the trigger reaches past its words at each side. It takes the same room inside, so
  // the words keep their place and the focus outline stands clear of them.
  reach: 16,
  // How far the focus outline stands inside the trigger. Its line is 2 pixels, so 4 stay clear
  // of the dashes above and below, and 10 between the outline and the words.
  focusInset: layout.focus.insets["6"].pixels,
  // The press a person can make on a touch screen: the trigger is taller than this already, so
  // it needs no unseen box.
  touch: 44,
  // The room inside the panel at each side, taken back outside, so a focus outline at the edge
  // of the answer is not clipped.
  room: 2 * menuMeasures.unit,
  // The chevron at the end of a trigger.
  icon: 20,
  // The room under the words of an open panel.
  bottomRoom: 16,
  motion: menuMeasures.motion,
  // The level of the heading of an item, unless the caller sets another.
  level: 3,
  // The count of exported parts.
  parts: 4,
} as const;
