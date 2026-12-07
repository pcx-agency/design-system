// What the Menu measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in
// its classes, and a test holds the two together, so a number here that the component no
// longer draws fails `pnpm test`. Sizes are in pixels and times in milliseconds.
export const menuMeasures = {
  // The unit of space, which the classes of the menu count in.
  unit: 4,
  rowHeight: 40,
  rowPadding: 12,
  rowGap: 8,
  iconSize: 16,
  labelHeight: 32,
  // The dot of a radio row.
  dotSize: 6,
  panelMinimumWidth: 192,
  panelPadding: 4,
  // The room between the panel and its trigger.
  panelOffset: 8,
  // The room between the panel and the edge of the window.
  windowRoom: 8,
  panelBlur: 14,
  // The ground under the panel, in percent.
  panelWash: 82,
  motion: 140,
  // Where the panel of an inner menu stands beside its row: level with the first row (the padding
  // and the line of the parent), and past the outer edge of the parent by that and 4 of air.
  innerMenuAlignOffset: -5,
  innerMenuSideOffset: 9,
  // The count of exported parts.
  parts: 15,
} as const;
