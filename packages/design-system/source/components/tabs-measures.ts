import { menuMeasures } from "./menu-measures.ts";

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
  // The hairline the list stands on, and the line of the current tab.
  hairline: 1,
  indicator: 2,
  // The room between the list and its panel: above the panel, or beside it when upright.
  room: { flat: 16, upright: 24 },
  // How long the line takes to slide to the current tab.
  motion: menuMeasures.motion,
  // How far the focus outline of a tab stands inside it, so the scrolling list never clips it.
  focusInset: 4,
  // The press a touch screen takes, each way, from the button's unseen box. In a column the
  // box doesn't grow past the tab, so the boxes of stacked tabs never overlap.
  touch: 44,
  // The count of exported parts.
  parts: 4,
} as const;
