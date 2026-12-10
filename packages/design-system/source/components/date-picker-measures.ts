// What the Date picker measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
// What it shares with the Button, the Pop-up and the Calendar is read from their data.
import { buttonMeasures } from "./button-measures.ts";
import { calendarMeasures } from "./calendar-measures.ts";
import { popUpMeasures } from "./pop-up-measures.ts";
import { upToOf } from "./window-widths.ts";

export const datePickerMeasures = {
  unit: buttonMeasures.unit,
  // The heights of the trigger, which are the Button's.
  heights: buttonMeasures.heights,
  // The room between the panel and its trigger, which is the Pop-up's.
  offset: popUpMeasures.offset,
  // The room inside the panel around the calendar: none beyond the calendar's own.
  padding: 0,
  // The width of the panel with one month, and with two side by side.
  width: {
    one: calendarMeasures.width,
    two:
      2 * calendarMeasures.width -
      calendarMeasures.padding * 2 +
      calendarMeasures.months,
  },
  // The width of the window from which a range shows two months: the first past the tablet
  // width of the layout tokens.
  tablet: upToOf("tablet") + 1,
  // How long the panel takes to open, which is the Pop-up's.
  motion: popUpMeasures.motion,
  // The count of exported parts.
  parts: 2,
} as const;
