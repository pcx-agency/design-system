// What the Select measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
// What the Select shares with the Menu is read from the Menu's data, and what it shares with
// the field, from the Input's.
import { inputMeasures } from "./input-measures.ts";
import { menuMeasures } from "./menu-measures.ts";

export const selectMeasures = {
  // The unit of space, which the classes count in.
  unit: menuMeasures.unit,
  // The heights of the trigger, which are the button's and the input's.
  heights: inputMeasures.heights,
  padding: {
    // The room at the start of the trigger, which is the field's.
    start: inputMeasures.paddingX,
    // The room at the end of the trigger, beside the chevron: one unit less than at the start.
    end: { small: 8, default: 12, large: 16 },
  },
  // The room between the value and the chevron.
  triggerGap: 8,
  // The chevron, and the check of a chosen row.
  icon: menuMeasures.icon,
  // The role of the line at rest, which is the field's.
  lineRole: inputMeasures.lineRole,
  // The touch target of the trigger.
  touch: 44,
  // The panel, which is the Menu's.
  row: { height: menuMeasures.row.height, padding: menuMeasures.row.padding },
  label: menuMeasures.label,
  panel: menuMeasures.panel,
  windowRoom: menuMeasures.windowRoom,
  motion: menuMeasures.motion,
  // The height of an arrow that scrolls a long list.
  arrowHeight: 24,
  // The count of exported parts.
  parts: 9,
} as const;
