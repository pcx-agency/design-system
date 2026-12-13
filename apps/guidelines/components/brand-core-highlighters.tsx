// The figure of the Brand core opening: highlighter pens, drawn on the isometric grid of the
// illustrations, floating over the cell. Each pen takes one brand color: a cap a little wider
// than the body, with a clip on its top; the body; a white collar; and a chisel tip, cut on a
// slant as a real highlighter's is. Every part is a flat solid showing three faces in three
// steps, the top the lightest. Under each pen lies the stroke it drew, the dashed highlight of
// the page; the stroke stays still while the pen floats over it.

import { Fragment } from "react";

type Family =
  "deep-tech-purple" | "electric-blue" | "digital-pink" | "innovation-yellow";

type Point3 = readonly [number, number, number];

// The screen place of a point of the grid: i runs down to the right, j down to the left and k up.
const screenOf = function screenOf([right, left, up]: Point3): [
  number,
  number,
] {
  return [(right - left) * 0.866, (right + left) * 0.5 - up];
};

const project = function project(point: Point3): string {
  const [x, y] = screenOf(point);
  return `${x.toFixed(2)},${y.toFixed(2)}`;
};

// The dashes of one edge of a stroke, so a dash starts at its first corner and ends at its
// last: about three units of dash and 2 of gap, stretched to fit the edge exactly. A corner never
// falls in a gap.
const dashesOf = function dashesOf(length: number): string {
  const gap = 2;
  const count = Math.max(2, Math.round((length + gap) / 5));
  const dash = (length - (count - 1) * gap) / count;
  return `${dash.toFixed(2)} ${String(gap)}`;
};

const shade = (family: Family, step: number) =>
  `var(--color-${family}-${String(step)})`;

const paper = (tone: "top" | "left" | "right") =>
  `var(--illustration-paper-${tone})`;

type Axis = "i" | "j";

type Box = {
  right: readonly [number, number];
  left: readonly [number, number];
  up: readonly [number, number];
  // The paint of its top, its face to the left and its face to the right.
  faces: readonly [string, string, string];
  // For a chisel: the axis of its length and the height of its top at the far end, lower than
  // at the near one, so its top slopes down to the point.
  chisel?: { axis: Axis; far: number };
};

// The three faces of a box that face the eye: the top, the face at the far j and the face at
// the far i.
const BoxFaces = function BoxFaces({ box }: { box: Box }) {
  const [r0, r1] = box.right;
  const [l0, l1] = box.left;
  const [k0, k1] = box.up;
  // The height of the top at a point: lower at the far end of a chisel.
  const top = function top(right: number, left: number): number {
    if (box.chisel === undefined) {
      return k1;
    }
    const isFar = box.chisel.axis === "i" ? right === r1 : left === l1;
    return isFar ? box.chisel.far : k1;
  };
  const faces: [Point3[], string][] = [
    [
      [
        [r0, l0, top(r0, l0)],
        [r1, l0, top(r1, l0)],
        [r1, l1, top(r1, l1)],
        [r0, l1, top(r0, l1)],
      ],
      box.faces[0],
    ],
    [
      [
        [r0, l1, top(r0, l1)],
        [r1, l1, top(r1, l1)],
        [r1, l1, k0],
        [r0, l1, k0],
      ],
      box.faces[1],
    ],
    [
      [
        [r1, l0, top(r1, l0)],
        [r1, l1, top(r1, l1)],
        [r1, l1, k0],
        [r1, l0, k0],
      ],
      box.faces[2],
    ],
  ];
  return (
    <Fragment>
      {faces.map(([points, fill], index) => (
        <polygon
          key={index}
          points={points.map((point) => project(point)).join(" ")}
          // A thin line in the color of the face closes the hairline gap the screen leaves
          // between two faces that meet.
          style={{
            fill,
            stroke: fill,
            strokeWidth: 0.5,
            strokeLinejoin: "round",
          }}
        />
      ))}
    </Fragment>
  );
};

// The measures of a pen, in units of the grid: half the width of its body, then the lengths of
// its cap, its body, its collar and its tip, in that order from the back.
const half = 8;
const lengths = { cap: 24, body: 54, collar: 6, tip: 10 } as const;
const total = lengths.cap + lengths.body + lengths.collar + lengths.tip;

// A box of a pen: `from` and `to` along its length, `across` its half width, `low` and `high`
// its bottom and its top, from the bottom of the body.
const part = function part(
  axis: Axis,
  [right, left, up]: Point3,
  from: number,
  to: number,
  across: number,
  low: number,
  high: number,
  faces: readonly [string, string, string],
  pointHeight?: number,
): Box {
  const along = axis === "i" ? right : left;
  const side = axis === "i" ? left : right;
  const length: readonly [number, number] = [along + from, along + to];
  const width: readonly [number, number] = [side - across, side + across];
  return {
    right: axis === "i" ? length : width,
    left: axis === "i" ? width : length,
    up: [up + low, up + high],
    faces,
    ...(pointHeight === undefined
      ? {}
      : { chisel: { axis, far: up + pointHeight } }),
  };
};

// The faces of a cap, darker than the body. Yellow takes lighter steps, as its dark steps
// turn brown.
const capFaces = function capFaces(
  family: Family,
): readonly [string, string, string] {
  const steps =
    family === "innovation-yellow" ? [400, 500, 600] : [600, 700, 800];
  return [
    shade(family, steps[0] ?? 600),
    shade(family, steps[1] ?? 700),
    shade(family, steps[2] ?? 800),
  ];
};

// A pen lying along one axis of the grid, its cap at the near end and its tip at the far one,
// its place given by the point under the middle of its cap end.
const penBoxes = function penBoxes(
  family: Family,
  axis: Axis,
  place: Point3,
): Box[] {
  const { cap, body, collar } = lengths;
  const height = half * 2;
  return [
    // The cap, half a unit wider than the body on every side, and the clip on its top.
    part(axis, place, 0, cap, half + 0.5, -0.5, height + 0.5, capFaces(family)),
    part(
      axis,
      place,
      4,
      cap - 4,
      1.5,
      height + 0.5,
      height + 2.5,
      capFaces(family),
    ),
    part(axis, place, cap, cap + body, half, 0, height, [
      shade(family, 300),
      shade(family, 400),
      shade(family, 500),
    ]),
    part(axis, place, cap + body, cap + body + collar, 5.5, 1.5, height - 1.5, [
      paper("top"),
      paper("left"),
      paper("right"),
    ]),
    // The chisel tip: its top slopes from the collar down to the point.
    part(
      axis,
      place,
      cap + body + collar,
      total,
      3.5,
      3.5,
      height - 3.5,
      [shade(family, 200), shade(family, 400), shade(family, 500)],
      6,
    ),
  ];
};

// The stroke a pen drew: a flat band under it, just below its body, from behind its cap to
// under its tip.
const strokePoints = function strokePoints(
  axis: Axis,
  [right, left, up]: Point3,
) {
  const corners: Point3[] =
    axis === "i"
      ? [
          [right - 24, left - 10, up - 14],
          [right + total, left - 10, up - 14],
          [right + total, left + 10, up - 14],
          [right - 24, left + 10, up - 14],
        ]
      : [
          [right - 10, left - 24, up - 14],
          [right - 10, left + total, up - 14],
          [right + 10, left + total, up - 14],
          [right + 10, left - 24, up - 14],
        ];
  return corners;
};

// The place of a pen on the grid from the screen place of its cap end: a pen along i keeps j
// at 0 and a pen along j keeps i at 0, and the height makes up the rest.
const placeOf = function placeOf(axis: Axis, x: number, y: number): Point3 {
  const along = axis === "i" ? x / 0.866 : -x / 0.866;
  const up = along / 2 - y;
  return axis === "i" ? [along, 0, up] : [0, along, up];
};

// The pens, in three rows of two at an even step down the cell: in each row a pen along i on
// the left and a pen along j on the right, the same distance from the middle, so each row
// meets in a chevron under the center. Each is placed on the screen by its cap end and floats
// at its own point of the loop.
const rows = [-130, -20, 90];
const reach = 120;
const pairs: [Family, Family][] = [
  ["innovation-yellow", "deep-tech-purple"],
  ["digital-pink", "electric-blue"],
  ["deep-tech-purple", "innovation-yellow"],
];
const pens: {
  family: Family;
  axis: Axis;
  x: number;
  y: number;
  delay: number;
}[] = rows.flatMap((y, row) => [
  {
    family: pairs[row]?.[0] ?? "innovation-yellow",
    axis: "i",
    x: -reach,
    y,
    delay: -row * 2,
  },
  {
    family: pairs[row]?.[1] ?? "deep-tech-purple",
    axis: "j",
    x: reach,
    y,
    delay: -row * 2 - 4,
  },
]);

// The ink a stroke takes, as the highlight of the page does: its dashed line and its wash.
// Purple washes with its ink, as its fill reads grey.
const strokeInk = (family: Family) => `var(--role-${family}-ink)`;
const strokeWash = (family: Family) =>
  family === "deep-tech-purple"
    ? `var(--role-${family}-ink)`
    : `var(--role-${family}-fill)`;

export const CoreHighlighters = function CoreHighlighters() {
  return (
    <figure className="col-start-2 flex items-center justify-center overflow-hidden border-l border-line px-frame-padding py-12 max-tablet:border-t max-tablet:border-l-0">
      <svg
        viewBox="-160 -170 320 340"
        role="img"
        aria-label="Highlighter pens in the four brand colors, each floating over the stroke it drew"
        className="block h-auto w-[min(100%,620px)]">
        {/* The strokes stay still on the ground. */}
        {pens.map((pen) => {
          const corners = strokePoints(
            pen.axis,
            placeOf(pen.axis, pen.x, pen.y),
          );
          const key = `stroke ${String(pen.x)},${String(pen.y)}`;
          return (
            <g key={key}>
              <polygon
                points={corners.map((corner) => project(corner)).join(" ")}
                style={{ fill: strokeWash(pen.family), fillOpacity: 0.16 }}
              />
              {corners.map((corner, index) => {
                const [x1, y1] = screenOf(corner);
                const [x2, y2] = screenOf(
                  corners[(index + 1) % corners.length] ?? corner,
                );
                return (
                  <line
                    key={index}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    style={{
                      stroke: strokeInk(pen.family),
                      strokeWidth: 1,
                      strokeDasharray: dashesOf(Math.hypot(x2 - x1, y2 - y1)),
                    }}
                  />
                );
              })}
            </g>
          );
        })}
        {/* The pens float over them, each at its own point of the loop. */}
        {pens.map((pen) => (
          <g
            key={`pen ${String(pen.x)},${String(pen.y)}`}
            className="moving:animate-float"
            style={{ animationDelay: `${String(pen.delay)}s`, fontSize: 40 }}>
            {penBoxes(
              pen.family,
              pen.axis,
              placeOf(pen.axis, pen.x, pen.y),
            ).map((box, index) => (
              <BoxFaces key={index} box={box} />
            ))}
          </g>
        ))}
      </svg>
    </figure>
  );
};
