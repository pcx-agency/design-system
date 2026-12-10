// What the Empty measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels.

import { strengths } from "../strengths.ts";

import { menuMeasures } from "./menu-measures.ts";

export const emptyMeasures = {
  // The unit of space, which the classes count in.
  unit: menuMeasures.unit,
  // The room above and below the column, and at each side of it.
  room: { vertical: 48, horizontal: 24 },
  // The most the words are wide, and the actions with them.
  words: 384,
  // The room under the tile, between the title and the description, and above the actions.
  gaps: { tile: 24, title: 8, actions: 24 },
  // The room between two actions, which stand in a row that wraps.
  actions: 8,
  // The room between two rows of actions that wrap, so a small button keeps 44 pixels to press.
  actionRows: 12,
  // The tile, square, and the mark in it, in the ink of one of the four brand colors.
  tile: 48,
  mark: 24,
  // The field of the tile: the ink of its color, at this share, as on the Avatar and the Item.
  wash: strengths.quiet.percent,
  // The brand colors a tile takes.
  colors: 4,
  // The dashed hairline of the outline variant.
  line: 1,
  // The level of the heading of the title, unless the caller sets another.
  level: 3,
  // The count of exported parts.
  parts: 5,
} as const;
