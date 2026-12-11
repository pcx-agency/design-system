// The camera, in Digital Pink. It stands on the platform facing down to the left, its front
// across j: a white body with its upright corners rounded, the hump of the viewfinder over the
// lens, a dial on top to the left and the shutter button to the right, where the hand holds it.
// The lens is two round bands along j, the barrel and the ring of the focus, and its front: a
// rim in the accent round the glass, in the deep accent, with a ring inside it.

import { box, circle, paperFaces, band, slab } from "./parts.ts";
import type { Faces } from "./parts.ts";
import type { Drawing, LatticePoint, Shape } from "./rules.ts";

// The measures of the camera, in units: half the width of its body, the back and the front of
// its body, its height, the radius of its upright corners, the height of the middle of its lens
// and the radius of the lens, and the front of the lens.
const measures = {
  width: 30,
  back: -14,
  front: 2,
  height: 30,
  corner: 4,
  lensHeight: 16,
  lensRadius: 12,
  lensFront: 14,
} as const;

const {
  width,
  back,
  front,
  height,
  corner,
  lensHeight,
  lensRadius,
  lensFront,
} = measures;

const accentFaces: Faces = {
  top: { accent: 400 },
  left: { accent: 600 },
  right: { accent: 700 },
};

// A round thing standing on the top of the body, at a place along i: a band and its top.
const knob = function knob(
  along: number,
  radius: number,
  faces: Faces,
): Shape[] {
  const center: LatticePoint = [along, -6, height];
  return [
    ...band(2, center, 2, radius, [faces.right, faces.left]),
    circle(2, [along, -6, height + 2], radius, { fill: faces.top }),
  ];
};

// A band of the lens from a place along j, so long: its quarter that turns up in the tone of a
// top, its quarter that turns to the right in the tone of a side to the right.
const lensBand = function lensBand(
  from: number,
  length: number,
  faces: Faces,
): Shape[] {
  return band(1, [0, from, lensHeight], length, lensRadius, [
    faces.top,
    faces.right,
  ]);
};

// A circle on the front of the lens.
const lensFace = function lensFace(
  radius: number,
  paint: Parameters<typeof circle>[3],
): Shape {
  return circle(1, [0, lensFront, lensHeight], radius, paint);
};

export const camera: Drawing = {
  accent: "digital-pink",
  subject: [
    ...slab([-width, width], [back, front], [0, height], corner, paperFaces),
    ...box([-10, 10], [-12, 0], [height, height + 6], paperFaces),
    ...knob(-20, 6, paperFaces),
    ...knob(20, 4, accentFaces),
    ...lensBand(front, 8, paperFaces),
    ...lensBand(front + 8, lensFront - front - 8, accentFaces),
    lensFace(lensRadius, { fill: { accent: 600 } }),
    lensFace(8, { fill: { accent: 900 } }),
    lensFace(4, { stroke: { paint: { accent: 600 }, weight: 2 } }),
  ],
};
