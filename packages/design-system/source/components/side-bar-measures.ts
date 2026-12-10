// What the Side bar measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels, times in milliseconds and strengths in percent.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

export const sideBarMeasures = {
  // The unit of space, which the classes of the side bar count in.
  unit: layout.unit,
  // The width of the side bar when it is open, and when it is narrowed to its marks.
  width: { open: 256, narrowed: 64 },
  // The room inside the side bar, at every side of the head, the body and the foot.
  room: 12,
  // A row: its height, the room at its sides, and the room between its mark and its words.
  row: { height: 40, padding: 12, gap: 8 },
  // The large row of the head and the foot: its height, the tile or the Avatar in it, the room
  // before the tile, and the room between the tile and the words.
  large: { height: 48, tile: 32, start: 4, gap: 12 },
  // The room between two rows of a list, and between two groups.
  between: 4,
  groups: 24,
  // The mark at the start of a row.
  mark: 16,
  // The height of the label of a group.
  label: 32,
  // The box at the end of a row, where a count, an action or a chevron stands, and how far it
  // stands from the end of the row.
  end: { box: 28, inset: 8 },
  // How much deeper the rows of an inner list stand, and where its hairline runs.
  inner: { depth: 24, line: 20 },
  // The washes: under the pointer, pressed, and the field of the current page in Electric Blue.
  wash: {
    hover: strengths.quiet.percent,
    pressed: strengths.strong.percent,
    current: strengths.quiet.percent,
  },
  // How long the width and the colors take to change.
  motion: layout.durations.motion.milliseconds,
  // The press a touch screen takes, each way.
  touch: 44,
  // The count of exported parts, the hook included.
  parts: 17,
} as const;
