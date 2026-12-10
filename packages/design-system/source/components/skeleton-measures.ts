// What the Skeleton measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The skeleton draws these numbers in its
// classes, and a test holds the two together, so a number here that the skeleton no longer
// draws fails `pnpm test`. Shares are in percent.
import { layout } from "../../generated/layout.ts";
import { strengths } from "../strengths.ts";

export const skeletonMeasures = {
  // The unit of space, which the sizes of a skeleton count in: it has none of its own, and the
  // caller's classes give it a size that is a multiple of this.
  unit: layout.unit,
  // The field is the ink of the theme at this share over the ground.
  wash: strengths.quiet.percent,
  // The least contrast of the field against the ground it stands on. It is a field that says
  // "something goes here", never one that must be read, so it is told from the ground and no
  // more.
  contrast: 1.1,
  // The count of exported parts.
  parts: 2,
} as const;
