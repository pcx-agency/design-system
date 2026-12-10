// What the Resizable measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. Sizes are in pixels, shares in percent and times in milliseconds.
import { layout } from "../../generated/layout.ts";

export const resizableMeasures = {
  // The unit of space, which the classes of the resizable count in.
  unit: layout.unit,
  // The line between two panels: a hairline in the quiet line, in every state.
  line: 1,
  // The grip in the middle of the line: a short line with round ends, 4 pixels thick. Under the
  // pointer and while dragged it turns Electric Blue and grows to 40 pixels along the line.
  grip: { thickness: 4, length: 32, grown: 40 },
  // The room around the line that takes a press, each way, in pixels. The package measures it
  // from the line, so it reaches this far beyond it. A finger takes the touch target of the
  // button, and a mouse the package's own.
  target: { fine: 10, coarse: 44 },
  // How far one press of an arrow key moves the line, as a share of the group. The package
  // moves it to the next size a panel snaps to, where the panel has some.
  step: 5,
  // How long the grip takes to change its color and its length.
  motion: layout.durations.motion.milliseconds,
  // The count of exported pieces of a page: the group, the panel and the handle.
  parts: 3,
  // The hooks the part exports again, so a page never imports the package.
  hooks: 1,
  // The least contrast of a mark against the ground it stands on.
  contrast: 3,
} as const;
