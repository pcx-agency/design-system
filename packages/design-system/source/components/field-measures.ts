// What the Field measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in
// its classes, and a test holds the two together, so a number here that the component no
// longer draws fails `pnpm test`. Sizes are in pixels.
import { layout } from "../../generated/layout.ts";

export const measuresForField = {
  // The unit of space, which the classes of the field count in.
  unit: layout.unit,
  gaps: {
    // Between the label, the control, the description and the message of a stacked field.
    stacked: 8,
    // Between the control and the label of an inline field.
    inline: 12,
    // Between the label, the description and the message beside an inline control.
    beside: 4,
    // Between the fields of a fieldset.
    fieldset: 24,
    // Between the choices of a group in a column.
    choice: 12,
    // Between the choices of a group in a row, which wraps: across, then down.
    choiceRow: 24,
    choiceWrap: 12,
    // Between the legend and its description, and between that head and the fields under it.
    legend: 4,
    head: 16,
    // Between the mark at the start of a message and the words.
    mark: 6,
  },
  // The mark at the start of a message.
  mark: 16,
  // The count of exported parts.
  parts: 4,
} as const;
