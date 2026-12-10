// What the Button group measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in
// its classes, and a test holds the two together, so a number here that the component no
// longer draws fails `pnpm test`. Sizes are in pixels and times in milliseconds.
import { layout } from "../../generated/layout.ts";

export const buttonGroupMeasures = {
  // The unit of space, which the classes of the group count in.
  unit: layout.unit,
  // The heights of a cell of words, which are the heights of the button. A field has one height,
  // the default one.
  heights: { small: 32, default: 40, large: 48 },
  // The room between a group and the group beside it, inside a group.
  gapBetweenGroups: 8,
  // The strength of the line of a separator, in percent of the letters of the fill.
  separatorStrength: 60,
  // The press a button takes on a touch screen, in height in a row and in width in a column.
  touch: 44,
  // How long the line of a cell of words takes to change color, which is the field's.
  motion: layout.durations.motion.milliseconds,
  // The count of exported parts, and of directions.
  parts: 3,
  directions: 2,
} as const;
