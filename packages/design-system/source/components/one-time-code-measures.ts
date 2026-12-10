// What the One-time code measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The part draws these numbers in its
// classes, and a test holds the two together. Sizes are in pixels and times in milliseconds.
// The height is the Input's, and the line and the motion are the Input's.
import { buttonMeasures } from "./button-measures.ts";
import { inputMeasures } from "./input-measures.ts";

export const oneTimeCodeMeasures = {
  // The unit of space, which the classes count in.
  unit: buttonMeasures.unit,
  // The one height of a character, which is also its width: a character stands in a square. It
  // is the height of the Input and of the default button.
  height: inputMeasures.height,
  // The line around a character. Two neighbors share one, so a group draws each line once.
  line: inputMeasures.line,
  // The role of the line at rest: Slate, the color of quiet lines. A test holds it to three to
  // one against the ground in both themes.
  lineRole: inputMeasures.lineRole,
  lineContrast: inputMeasures.lineContrast,
  // The least ratio of the character against the ground, as for any running letters.
  letterContrast: 4.5,
  // The field of the character under the keyboard: the focus color, in percent. The focus
  // outline itself stands around the whole code, at the line and the offset of the button.
  mark: 20,
  // The length of the separator between two groups, and the room on each side of it.
  separator: 8,
  gap: 8,
  // The height of the press a touch screen takes on a character, the touch target of the system.
  // The character keeps its width, so the target grows up and down only.
  touch: buttonMeasures.touch,
  // How long the line takes to change color.
  motion: inputMeasures.motion,
  // The count of exported parts.
  parts: 4,
} as const;
