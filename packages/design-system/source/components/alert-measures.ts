// What the Alert measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels, shares in percent and contrast in a ratio to one.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

export const alertMeasures = {
  // The unit of space, which the classes of the alert count in.
  unit: layout.unit,
  // The shape: the room inside it, the field and the hairline as shares of the ink of the status.
  field: { padding: 20, wash: strengths.quiet.percent, line: 24 },
  // The tile of the status, the sign in it, the wash of the tile as a share of the ink of the
  // status in each theme, and the room between the tile and the title.
  tile: {
    size: 28,
    mark: 16,
    wash: { light: strengths.strong.percent, dark: 24 },
    gap: 12,
  },
  // The room above and below the title, so one line is as tall as the tile, and the room
  // between the title and the description.
  titleRoom: 2,
  descriptionRoom: 4,
  // The room above the actions, and between two of them.
  actions: { room: 16, gap: 8 },
  // The close button: a small button of 32 with a cross of 16, taken up and out by 8, so it
  // stands 12 pixels in from the top and from the end, and its cross stands on the padding.
  close: { size: 32, cross: 16, offset: -8 },
  // The longest line of the description.
  descriptionWidth: 640,
  // The statuses an alert can take.
  statuses: 4,
  // The contrast of the mark on its tile and of the words on the field.
  contrast: { mark: 3, words: 4.5 },
  // The count of exported parts.
  parts: 5,
} as const;
