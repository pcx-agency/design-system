// What the Card measures, as data: the numbers the guidelines page shows. It has no "use
// client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails its test. Sizes are in pixels.
import { layout } from "../../generated/layout.ts";

export const measuresForCard = {
  // The unit of space, which the classes of the card count in.
  unit: layout.unit,
  // The room inside the card at every side, and between its blocks.
  padding: 24,
  gap: 16,
  // The room between the title and the words under it, and between the title and its action.
  titleGap: 4,
  actionGap: 16,
  // The line of the card, a hairline. A card inside a group has none of its own.
  line: 1,
  // The height of the first line of a title, on which its action is centered.
  titleLine: 24,
  // The room between two actions of the footer.
  footerGap: 8,
  // The room between two rows of actions that wrap, so a small button keeps 44 pixels to press.
  footerRows: 12,
  // The level of the heading of a title, unless the caller sets another.
  level: 3,
  // The counts of cards a group puts side by side: two from the tablet width, four from the
  // wide one.
  columns: { least: 2, most: 4 },
  // The count of exported parts.
  parts: 9,
} as const;
