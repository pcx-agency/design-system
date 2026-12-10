// What the Avatar measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels and strengths in percent.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

export const avatarMeasures = {
  // The unit of space, which the classes of the avatar count in.
  unit: layout.unit,
  // The heights of each size, which are the heights of the Button. The avatar is as wide as it
  // is tall.
  heights: { small: 32, default: 40, large: 48 },
  // The size of the one letter at each size of the avatar: a little under half its height, on
  // the steps of the type scale. A count of a group holds more characters, so it is smaller.
  letter: { small: 14, default: 18, large: 22 },
  count: { small: 12, default: 14, large: 14 },
  // The hairline around the field.
  line: 1,
  // The field of the letter: the ink of the color, at this share.
  wash: strengths.quiet.percent,
  // The point of the badge at the end corner, at each size, and the line around it in the
  // color of the ground.
  point: { small: 8, default: 8, large: 12 },
  cutout: 2,
  // How far each avatar of a group stands over the one before it. The line in the color of the
  // ground around it is as thick as the line around the point.
  overlap: 8,
  // The least contrast of the letter, as a ratio, and of a line or a point.
  contrast: { letters: 4.5, mark: 3 },
  // The count of exported parts.
  parts: 6,
} as const;
