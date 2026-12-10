// What the Item measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels and strengths in percent.

import { strengths } from "../strengths.ts";

import { menuMeasures } from "./menu-measures.ts";

export const itemMeasures = {
  // The unit of space, which the classes count in.
  unit: menuMeasures.unit,
  row: {
    // The least height of an item: the 40 pixels of its media and of its two lines of words,
    // with 16 above and below.
    height: 72,
    padding: 16,
    // The room between the media, the words and the end.
    gap: 16,
  },
  // The words: the title in the body style (16) over the description in the small style (14),
  // each on a line of 20 pixels, with no room between them, so the two are 40 pixels tall.
  lines: { title: 16, description: 14, height: 20, gap: 0 },
  media: {
    // Every kind of media is as tall as the two lines of words.
    height: 40,
    // The bare mark and the mark in a tile.
    mark: 20,
    // The tile, square, and the picture, wider than it is tall.
    tile: 40,
    picture: 64,
    // The field of a tile: the ink of its color, at this share.
    wash: strengths.quiet.percent,
  },
  // The chevron after a value on a linked row.
  chevron: 16,
  // The room between two actions, or between a value and its chevron.
  actions: 8,
  // The wash of the ink under the pointer, on a row that is a link.
  wash: strengths.quiet.percent,
  // How far the wash of a linked row reaches past the row at each side, and how far it keeps
  // from the dashed lines above and below: 12 pixels of room stand around what the row holds on
  // every side.
  reach: 12,
  lineRoom: 4,
  // The press a person can make on a touch screen: a row is taller than this already.
  touch: 44,
  // The count of exported parts.
  parts: 9,
} as const;
