// The parts the subjects are built of: lines, boxes, rounded slabs, circles and round bands,
// each a few shapes of the grid, so a subject reads as the thing it is and not as its parts.

import { axesAcross, face, rectangle, slab } from "./rules.ts";
import type {
  Axis,
  Extent,
  Faces,
  Cylinder,
  LatticePoint,
  Outline,
  Paint,
  Shape,
  Stroke,
} from "./rules.ts";

export { rectangle, slab };
export type { Extent, Faces };

// Paper, in tones that change with the theme.
export const paper = {
  top: { paper: "top" },
  left: { paper: "left" },
  right: { paper: "right" },
  line: { paper: "line" },
  edge: { paper: "edge" },
  deep: { paper: "deep" },
} as const satisfies Record<string, Paint>;

export const paperFaces: Faces = {
  top: paper.top,
  left: paper.left,
  right: paper.right,
};

export const line = function line(
  from: LatticePoint,
  to: LatticePoint,
  stroke: Stroke,
): Outline {
  return {
    kind: "outline",
    start: from,
    steps: [{ to }],
    isClosed: false,
    stroke,
  };
};

// The three faces of a box that look to the eye.
export const box = function box(
  along: Extent,
  across: Extent,
  rise: Extent,
  faces: Faces,
): Shape[] {
  const [alongFrom, alongTo] = along;
  const [acrossFrom, acrossTo] = across;
  const [bottom, top] = rise;
  return [
    face(
      [
        [alongFrom, acrossTo, top],
        [alongTo, acrossTo, top],
        [alongTo, acrossTo, bottom],
        [alongFrom, acrossTo, bottom],
      ],
      faces.left,
    ),
    face(
      [
        [alongTo, acrossFrom, top],
        [alongTo, acrossTo, top],
        [alongTo, acrossTo, bottom],
        [alongTo, acrossFrom, bottom],
      ],
      faces.right,
    ),
    face(
      [
        [alongFrom, acrossFrom, top],
        [alongTo, acrossFrom, top],
        [alongTo, acrossTo, top],
        [alongFrom, acrossTo, top],
      ],
      faces.top,
    ),
  ];
};

// A full circle on the plane across an axis, round a center, as a face or as a line.
export const circle = function circle(
  axis: Axis,
  center: LatticePoint,
  radius: number,
  paint: { fill: Paint } | { stroke: Stroke },
): Outline {
  const [first, second] = axesAcross(axis);
  const offset = (axisOf: Axis, sign: number): LatticePoint => {
    const point = [...center] as [number, number, number];
    point[axisOf] += sign * radius;
    return point;
  };
  return {
    kind: "outline",
    start: offset(first, 1),
    steps: [
      { to: offset(second, 1), center },
      { to: offset(first, -1), center },
      { to: offset(second, -1), center },
      { to: offset(first, 1), center },
    ],
    isClosed: true,
    ...paint,
  };
};

// The band of a round thing along an axis, the half of it that looks to the eye, in two tones:
// the quarter that turns to the first axis across it in the first tone, the quarter that turns
// to the second in the second. Across i they are j and k, across j they are k and i, across k
// they are i and j, so each quarter takes the tone of the face of a box that looks the same way.
export const band = function band(
  axis: Axis,
  center: LatticePoint,
  length: number,
  radius: number,
  tones: readonly [Paint, Paint],
): Cylinder[] {
  const [first, second] = tones;
  const base = { kind: "cylinder", axis, center, length, radius } as const;
  return [
    { ...base, from: -45, to: 45, fill: first },
    { ...base, from: 45, to: 135, fill: second },
  ];
};

// A bar with round ends, flat on the plane across an axis: a line of an interface or of
// writing. Its two ends are the centers of its round ends, which differ along one axis of the
// plane; its radius is half its width. Each round end is two quarters of a circle.
export const stadium = function stadium(
  axis: Axis,
  from: LatticePoint,
  to: LatticePoint,
  radius: number,
  fill: Paint,
): Outline {
  const [first, second] = axesAcross(axis);
  const along = from[first] === to[first] ? second : first;
  const across = along === first ? second : first;
  const sign = Math.sign((to[along] ?? 0) - (from[along] ?? 0)) || 1;
  const offset = (
    point: LatticePoint,
    axisOf: Axis,
    amount: number,
  ): LatticePoint => {
    const moved = [...point] as [number, number, number];
    moved[axisOf] += amount;
    return moved;
  };
  return {
    kind: "outline",
    start: offset(from, across, -radius),
    steps: [
      { to: offset(to, across, -radius) },
      { to: offset(to, along, sign * radius), center: to },
      { to: offset(to, across, radius), center: to },
      { to: offset(from, across, radius) },
      { to: offset(from, along, -sign * radius), center: from },
      { to: offset(from, across, -radius), center: from },
    ],
    isClosed: true,
    fill,
  };
};

// Half a ring, flat on the plane across an axis, round a center, bulging along another axis of
// that plane: the face of a handle. Its two radii are those of its outer and its inner edge.
export const arch = function arch(
  axis: Axis,
  center: LatticePoint,
  bulge: Axis,
  outer: number,
  inner: number,
  fill: Paint,
): Outline {
  const [first, second] = axesAcross(axis);
  const other = bulge === first ? second : first;
  const at = (out: number, side: number): LatticePoint => {
    const point = [...center] as [number, number, number];
    point[bulge] += out;
    point[other] += side;
    return point;
  };
  return {
    kind: "outline",
    start: at(0, outer),
    steps: [
      { to: at(outer, 0), center },
      { to: at(0, -outer), center },
      { to: at(0, -inner) },
      { to: at(inner, 0), center },
      { to: at(0, inner), center },
    ],
    isClosed: true,
    fill,
  };
};

// The handle of a cup: half a ring on the plane across j, out along i from a place on the
// wall, as thick as twice its half thickness along j. Its round outer edge turns up in the tone
// of a top and to the right in the tone of a side to the right; its face looks to the left.
export const handle = function handle(
  center: LatticePoint,
  outer: number,
  inner: number,
  half: number,
): Shape[] {
  const [alongI, alongJ, up] = center;
  const back: LatticePoint = [alongI, alongJ - half, up];
  const base = {
    kind: "cylinder",
    axis: 1,
    center: back,
    length: half * 2,
    radius: outer,
  } as const;
  return [
    { ...base, from: 0, to: 135, fill: paper.right },
    arch(1, [alongI, alongJ + half, up], 0, outer, inner, paper.left),
  ];
};
