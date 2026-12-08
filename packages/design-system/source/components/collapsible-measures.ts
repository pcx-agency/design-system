// What the Collapsible measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component has no look of its own, so
// only its motion and the room it asks of the caller are numbers. A test holds them to the
// component. Sizes are in pixels and times in milliseconds.
import { menuMeasures } from "./menu-measures.ts";

export const collapsibleMeasures = {
  // How long the panel takes to open or close, as the other layers do.
  motion: menuMeasures.motion,
  // The room the caller gives a field inside the panel, so that its focus outline is not
  // clipped. The part draws none: it only asks for it.
  room: 2 * menuMeasures.unit,
  // The count of exported parts.
  parts: 3,
} as const;
