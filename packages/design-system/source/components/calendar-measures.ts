// What the Calendar measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels, times in milliseconds and strengths in percent.
import { layout } from "../../generated/layout.ts";

import { buttonMeasures } from "./button-measures.ts";

export const calendarMeasures = {
  // The unit of space, which the classes of the calendar count in.
  unit: buttonMeasures.unit,
  // The cell of a day, a square as tall as the default button. A day takes a press in all
  // of it.
  day: 40,
  // The tile a day is drawn as, in the middle of its cell, and the room that leaves between
  // two days, across and down.
  tile: 36,
  between: 4,
  // The days of a week.
  week: 7,
  // The room around the days, on each side.
  padding: 16,
  // One month: seven days and the room around them, which fits a phone.
  width: 312,
  // The row of the caption, as tall as the buttons for the months at its end.
  caption: 40,
  // The row of the heads of the days.
  heads: 32,
  // The room between the caption and the heads of the days.
  gap: 8,
  // The room between two months side by side.
  months: 32,
  // The weeks a month always shows, so the calendar keeps one height.
  weeks: 6,
  // The line under the number of today: its thickness, its length and its room from the
  // bottom of the day.
  today: { line: 2, length: 16, lift: 6 },
  // The wash of the ink under the pointer and between the ends of a range.
  wash: buttonMeasures.washes.quiet,
  // How far the focus outline stands inside a day, and inside a chosen day.
  focus: {
    inside: layout.focus.insets["2"].pixels,
    chosen: layout.focus.insets["4"].pixels,
  },
  // How long a day takes to change color.
  motion: buttonMeasures.motion,
  // The count of exported parts.
  parts: 1,
} as const;
