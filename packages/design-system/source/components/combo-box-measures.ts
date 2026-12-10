// What the Combo box measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
// What the Combo box shares with the Menu is read from the Menu's data, what it shares with the
// field and its height from the Input's, and its touch target from the Button's.
import { strengths } from "../strengths.ts";

import { buttonMeasures } from "./button-measures.ts";
import { inputMeasures } from "./input-measures.ts";
import { menuMeasures } from "./menu-measures.ts";

export const comboBoxMeasures = {
  // The unit of space, which the classes count in.
  unit: menuMeasures.unit,
  // The one height of the field, which is the height of the Input and of the default button.
  height: inputMeasures.height,
  // The room at the start of the field, which is the Input's.
  padding: inputMeasures.paddingX,
  // The chevron, the check of a chosen row and the mark column.
  icon: menuMeasures.icon,
  // The role of the line at rest, which is the field's.
  lineRole: inputMeasures.lineRole,
  // A chip of the field of several choices.
  chip: {
    height: 24,
    // The room between two chips, and inside the line of the field beside and above them. One
    // line of chips stands in the middle of a field as tall as an input.
    gap: 8,
    side: 8,
    above: 4,
    // The button that removes it, and the mark inside that button.
    remove: 20,
    mark: 12,
    lineRole: inputMeasures.lineRole,
  },
  // The least width of the input beside the chips.
  inputMinimum: 64,
  // The touch target of the buttons inside the field.
  touch: buttonMeasures.touch,
  // The panel, which is the Menu's, and its rows and labels.
  row: { height: menuMeasures.row.height, padding: menuMeasures.row.padding },
  label: menuMeasures.label,
  panel: {
    padding: menuMeasures.panel.padding,
    offset: menuMeasures.panel.offset,
    blur: menuMeasures.panel.blur,
    wash: menuMeasures.panel.wash,
  },
  // The words that say nothing was found, as tall as a list of one row.
  empty: 48,
  // The wash of the ink under the row with the pointer or the keyboard, in percent.
  highlight: strengths.quiet.percent,
  windowRoom: menuMeasures.windowRoom,
  motion: menuMeasures.motion,
  // The count of exported parts.
  parts: 12,
} as const;
