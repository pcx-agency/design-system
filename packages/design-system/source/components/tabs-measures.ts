import { layout } from "../../generated/layout.ts";

import { menuMeasures } from "./menu-measures.ts";
import { toggleGroupMeasures } from "./toggle-group-measures.ts";

// What the Tabs measure, as data: the numbers the guidelines page shows. It has no "use client",
// so a page on the server reads it too. The component draws these numbers in its classes, and a
// test holds the two together, so a number here that the component no longer draws fails
// `pnpm test`. Sizes are in pixels and times in milliseconds.
export const tabsMeasures = {
  // The unit of space, which the classes of the tabs count in.
  unit: menuMeasures.unit,
  // A tab: its height, the room at each side of its words and the gap to an icon.
  tab: { height: 40, padding: 16, gap: 8 },
  // The icon in a tab.
  icon: 16,
  // The hairline the list stands on, or that stands around it in the pill look, and the line
  // of the current tab in the line look.
  hairline: 1,
  indicator: 2,
  // The room between the list and its panel: above the panel, or beside it when the tabs are
  // vertical.
  room: { flat: 16, vertical: 24 },
  // How long the line takes to slide to the current tab.
  motion: menuMeasures.motion,
  // How far the focus outline of a tab stands inside it, so the scrolling list never clips it.
  focusInset: layout.focus.insets["4"].pixels,
  // The press a touch screen takes, each way, from the button's unseen box. In a column the
  // box doesn't grow past the tab, so the boxes of stacked tabs never overlap.
  touch: 44,
  // The pill look is the pill look of the Toggle group, so its numbers are
  // read from there: the height of a row, the height of a tab, the corner of the list, which is
  // half its height, the room inside its hairline and the gap between the tabs.
  pill: {
    height: toggleGroupMeasures.height,
    tab: toggleGroupMeasures.pill,
    corner: toggleGroupMeasures.corner,
    room: toggleGroupMeasures.room,
    gap: toggleGroupMeasures.gap,
    // How far the focus outline of a pill tab stands off it, so the outline reads apart from
    // the pill of Electric Blue. With the strong line it fills the room inside the list.
    focusOffset: 1,
  },
  // The count of exported parts, and of looks.
  parts: 4,
  looks: 2,
} as const;
