// What the Toggle group measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels and times in milliseconds. What it shares with
// the button is read from the Button's data.
import { layout } from "../../generated/layout.ts";

import { buttonMeasures } from "./button-measures.ts";

export const toggleGroupMeasures = {
  // The unit of space, which the classes of the group count in.
  unit: buttonMeasures.unit,
  // The height of a row, which is the default button's, and of an item of a column in the
  // outline look.
  height: buttonMeasures.heights.default,
  // The height of an item of the pill look: 8 pixels under the group, so the line and the room
  // inside take 4 pixels on each side.
  pill: 32,
  // The corner of a group in the pill look, half the height of a row.
  corner: 20,
  // The room inside the line of a group in the pill look, and between its items.
  room: 3,
  gap: 2,
  // The room at each side of the words of an item.
  padding: 16,
  // The icon of an item, which is the default button's.
  icon: buttonMeasures.icon.default,
  // The line around the group, and between the items of the outline look.
  line: 1,
  // How far inside an item of the outline look its focus outline stands.
  inset: layout.focus.insets["2"].pixels,
  // How long an item takes to change color.
  motion: layout.durations.motion.milliseconds,
  // The press a touch screen takes, in height in a row.
  touch: 44,
  // The count of exported parts, and of looks.
  parts: 2,
  looks: 2,
} as const;
