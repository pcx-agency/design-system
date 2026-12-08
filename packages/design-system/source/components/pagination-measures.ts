import { menuMeasures } from "./menu-measures.ts";

// What the Pagination measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels and times in milliseconds.
export const paginationMeasures = {
  // The unit of space, which the classes of the pagination count in.
  unit: menuMeasures.unit,
  // A page number is a square of the height of a button, and so is the ellipsis.
  link: 40,
  // The room between two links.
  gap: 4,
  // Previous and next, from the phone width up: the room between the chevron and the word, the
  // room on the side of the chevron (one unit less, because the mark carries air in its box)
  // and the room on the other side.
  word: { gap: 8, beside: 16, away: 20 },
  // The chevron of previous and next, and the dots of the ellipsis.
  icon: { chevron: 18, dots: 16 },
  // How long a link takes to change color.
  motion: menuMeasures.motion,
  // The press a touch screen takes, each way.
  touch: 44,
  // The count of exported parts.
  parts: 7,
} as const;
