// The open book, in Deep Tech Purple. It lies open on the platform, its spine along i under the
// gutter. Its two thin boards lie flat in the accent, with the spine between them a step darker.
// On each board stands a block of pages, set in from the board on its three open sides, flat on
// top and bending down into the gutter as a quarter of a circle, so the edges of its pages at the
// tail make nested curves round the gutter, as on a real open book. A few lines of writing run
// across each page, and the ribbon comes out of the gutter at the tail and lies on the platform.

import { box, line, paper, stadium } from "./parts.ts";
import type { Faces } from "./parts.ts";
import { face } from "./rules.ts";
import type { Drawing, LatticePoint, Paint, Shape } from "./rules.ts";

const boards: Faces = {
  top: { accent: 500 },
  left: { accent: 600 },
  right: { accent: 700 },
};

const spine: Faces = {
  top: { accent: 700 },
  left: { accent: 800 },
  right: { accent: 900 },
};

// The measures of the book, in units: the thickness of a board, and how far it stands out of
// the pages; the head and the tail of the pages along the spine; the width of a page from the
// gutter to the fore-edge; the height of the top of the pages; and the room between two edges
// of pages.
const measures = {
  board: 2,
  head: -22,
  tail: 22,
  width: 32,
  top: 8,
  leaf: 2,
} as const;

const { board, head, tail, width, top, leaf } = measures;

// The pages bend into the gutter round a quarter of a circle from the board to their top.
const bend = top - board;

// The lines of writing, one every four units down a page, the last one short, as a paragraph.
export const writingRows = [-14, -10, -6, -2, 2, 6] as const;

// The edges of pages, on the side of a block at the fore-edge and on its face at the tail, a
// step darker than the face they stand on.
const edgeAtForeEdge = { paint: paper.right, weight: 2 } as const;
const edgeAtTail = { paint: paper.edge, weight: 2 } as const;

// The heights of the edges of pages drawn on the side of a block, one leaf apart.
const pageEdgeHeights: readonly number[] = [board + leaf, board + leaf * 2];

// A quarter of the bend of a block of pages into the gutter, from one angle to another.
const curvingBand = function curvingBand(
  side: -1 | 1,
  from: number,
  to: number,
  fill: Paint,
): Shape {
  return {
    kind: "cylinder",
    axis: 0,
    center: [head, side * bend, board],
    length: tail - head,
    radius: bend,
    from,
    to,
    fill,
  };
};

// A block of pages, on the far side of the gutter when the side is minus one, or the near side
// when it is one: its bend, its top, its writing, its side at the fore-edge when it looks to the
// eye, and its face at the tail with the edges of its pages.
const pages = function pages(side: -1 | 1): Shape[] {
  const outer = side * width;
  const curveStart = side * bend;
  const centerAtTail: LatticePoint = [tail, curveStart, board];
  const faceAtTail: Shape =
    side === -1
      ? {
          kind: "outline",
          start: [tail, outer, board],
          steps: [
            { to: [tail, outer, top] },
            { to: [tail, curveStart, top] },
            { to: [tail, 0, board], center: centerAtTail },
          ],
          isClosed: true,
          fill: paper.right,
        }
      : {
          kind: "outline",
          start: [tail, 0, board],
          steps: [
            { to: [tail, curveStart, top], center: centerAtTail },
            { to: [tail, outer, top] },
            { to: [tail, outer, board] },
          ],
          isClosed: true,
          fill: paper.right,
        };
  const edgesAtTail = pageEdgeHeights.map((height): Shape => {
    const radius = height - board;
    return side === -1
      ? {
          kind: "outline",
          start: [tail, outer, height],
          steps: [
            { to: [tail, curveStart, height] },
            { to: [tail, curveStart + radius, board], center: centerAtTail },
          ],
          isClosed: false,
          stroke: edgeAtTail,
        }
      : {
          kind: "outline",
          start: [tail, curveStart - radius, board],
          steps: [
            { to: [tail, curveStart, height], center: centerAtTail },
            { to: [tail, outer, height] },
          ],
          isClosed: false,
          stroke: edgeAtTail,
        };
  });
  const lines = writingRows.map((row, index) => {
    const isLast = index === writingRows.length - 1;
    const inner = side * (bend + 4);
    const end = side * (isLast ? 20 : width - 4);
    return stadium(2, [row, inner, top], [row, end, top], 0.5, paper.line);
  });
  const foreEdge =
    side === 1
      ? [
          {
            kind: "outline",
            start: [head, outer, top],
            steps: [
              { to: [tail, outer, top] },
              { to: [tail, outer, board] },
              { to: [head, outer, board] },
            ],
            isClosed: true,
            fill: paper.left,
          } satisfies Shape,
          ...pageEdgeHeights.map((height) =>
            line([head, outer, height], [tail, outer, height], edgeAtForeEdge),
          ),
        ]
      : [];
  return [
    // The bend. The far one turns to the eye, lit as a side below and as a top above; of the
    // near one only the top shows, as it turns away.
    ...(side === -1
      ? [curvingBand(-1, 0, 45, paper.left), curvingBand(-1, 45, 90, paper.top)]
      : [curvingBand(1, 90, 135, paper.top)]),
    {
      kind: "outline",
      start: [head, curveStart, top],
      steps: [
        { to: [tail, curveStart, top] },
        { to: [tail, outer, top] },
        { to: [head, outer, top] },
      ],
      isClosed: true,
      fill: paper.top,
    },
    ...lines,
    ...foreEdge,
    faceAtTail,
    ...edgesAtTail,
  ];
};

// The ribbon, as wide as five half steps: out of the gutter at the tail, over the end of the
// spine and down its face, in the book, then out on the platform, where it hangs past the foot
// of the book and ends in a notch, cut at 45 degrees.
const ribbonSide = 2.5;
const ribbonEnd = 34;

const ribbonInBook: Shape[] = [
  face(
    [
      [tail, -ribbonSide, board],
      [tail + board, -ribbonSide, board],
      [tail + board, ribbonSide, board],
      [tail, ribbonSide, board],
    ],
    { accent: 300 },
  ),
  face(
    [
      [tail + board, -ribbonSide, board],
      [tail + board, ribbonSide, board],
      [tail + board, ribbonSide, 0],
      [tail + board, -ribbonSide, 0],
    ],
    { accent: 500 },
  ),
];

const ribbonOnPlatform: Shape[] = [
  face(
    [
      [tail + board, -ribbonSide, 0],
      [ribbonEnd, -ribbonSide, 0],
      [ribbonEnd - ribbonSide, 0, 0],
      [ribbonEnd, ribbonSide, 0],
      [tail + board, ribbonSide, 0],
    ],
    { accent: 300 },
  ),
];

export const openBook: Drawing = {
  accent: "deep-tech-purple",
  overhang: ribbonOnPlatform,
  subject: [
    ...box(
      [head - board, tail + board],
      [-width - board, -2],
      [0, board],
      boards,
    ),
    ...box([head - board, tail + board], [-2, 2], [0, board], spine),
    ...box(
      [head - board, tail + board],
      [2, width + board],
      [0, board],
      boards,
    ),
    ...pages(-1),
    ...pages(1),
    ...ribbonInBook,
  ],
};
