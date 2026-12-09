// What the Alert dialog measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. It stands on the surface of the Dialog,
// so its numbers are the Dialog's, and a test holds the two together.
import { layout } from "../../generated/layout.ts";

import { dialogMeasures } from "./dialog-measures.ts";

export const alertDialogMeasures = {
  // The unit of space, which the classes count in.
  unit: dialogMeasures.unit,
  // A question is short, so the Alert dialog has the default width of the Dialog and no other.
  width: dialogMeasures.widths.default,
  windowRoom: dialogMeasures.windowRoom,
  padding: dialogMeasures.padding,
  gap: dialogMeasures.gap,
  footerGap: dialogMeasures.footerGap,
  footerRoom: dialogMeasures.footerRoom,
  motion: dialogMeasures.motion,
  // The width, in pixels, from which the two actions stand side by side: one more than the
  // phone width of the layout. Below it they stack, the main one on top.
  rowFrom:
    (layout.breakpoints.find((step) => step.key === "phone")?.upTo ?? 0) + 1,
  // The move, which is a rise, as in the Dialog.
  rise: dialogMeasures.rise,
  // The count of exported parts.
  parts: 9,
} as const;
