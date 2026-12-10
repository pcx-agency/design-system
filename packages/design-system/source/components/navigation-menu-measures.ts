// What the Navigation menu measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in
// its classes, and a test holds the two together, so a number here that the component no
// longer draws fails `pnpm test`. Sizes are in pixels and times in milliseconds.
//
// Its popup is the panel of the Menu, so the unit, the room to its trigger, the room to the edge
// of the window and the time of its motion are read from the Menu's measures, never typed twice.
import { strengths } from "../strengths.ts";

import { menuMeasures } from "./menu-measures.ts";

export const navigationMenuMeasures = {
  // The unit of space, which the classes of the navigation menu count in.
  unit: menuMeasures.unit,
  // An item of the bar, a trigger or a link: its height, the room at each side of its words,
  // the room on the side of the chevron, one unit less, and the gap before the chevron.
  item: { height: 40, padding: 12, beside: 8, gap: 4 },
  // The chevron of a trigger.
  icon: 16,
  // The room between two items of the bar, and between two lines of a bar that wraps.
  gap: 4,
  // The wash of the ink under the pointer and while a panel is open, in percent.
  wash: strengths.quiet.percent,
  // The press a touch screen takes on an item of the bar, each way.
  touch: 44,
  // A link inside a panel: its height with a name only, its height with a line of description,
  // the room at each side and the room above and below.
  row: { height: 40, described: 56, padding: 12, block: 8 },
  panel: {
    // The width a panel takes unless its caller gives another.
    width: 320,
    // The room inside the panel, which holds the focus outline of a link clear of its edge.
    padding: 8,
    // The room between the popup and its trigger.
    offset: menuMeasures.panel.offset,
  },
  // The room between the popup and the edge of the window.
  windowRoom: menuMeasures.windowRoom,
  // The line under the name of the current page, in Electric Blue.
  line: 2,
  // How long the popup takes to fade, move and change its size.
  motion: menuMeasures.motion,
  // How long the pointer rests on a trigger before its panel opens, and how long the panel
  // waits after the pointer leaves before it closes. These are Base UI's own.
  delay: 50,
  closing: 50,
  // The count of exported parts.
  parts: 6,
} as const;
