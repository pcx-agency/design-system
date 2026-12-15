// What the Menu measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in
// its classes, and a test holds the two together, so a number here that the component no
// longer draws fails `pnpm test`. Sizes are in pixels and times in milliseconds.
import { layout } from "../../generated/layout.ts";

export const menuMeasures = {
  // The unit of space, which the classes of the menu count in.
  unit: layout.unit,
  // A row is taller on a touch screen, so a press takes the height a finger needs.
  row: { height: 40, padding: 12, gap: 8, touch: 44 },
  icon: 16,
  label: { height: 32 },
  // The dot of a radio row.
  dot: 6,
  panel: {
    minimumWidth: 192,
    padding: 4,
    // The room between the panel and its trigger.
    offset: 8,
    blur: 14,
    // The ground under the panel, in percent.
    wash: 82,
  },
  // The room between the panel and the edge of the window.
  windowRoom: 8,
  motion: layout.durations.motion.milliseconds,
  // Where the panel of an inner menu stands beside its row: level with the first row (the padding
  // and the line of the parent), and past the outer edge of the parent by that and three of air.
  innerMenuAlignOffset: -5,
  innerMenuSideOffset: 8,
  // The count of exported parts.
  parts: 15,
} as const;
