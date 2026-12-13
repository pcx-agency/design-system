// The rules of the illustrations of PCX. There is one style: isometric, after the isometric
// style of the IBM Design Language. A picture is one subject on one platform, alone on the
// section, with much air round it and nothing behind it, in the dark theme and in the light one.
//
// The platform is the same in every picture, so the pictures make one family: a thin square
// slab, its top a quiet step of the theme with a hairline round it, its two sides in steps of
// the brand color of the picture. The subject stands in its middle, large, a true and simple
// thing: white and light grey faces, the tones of paper, and a few parts in the same brand color.
//
// A picture takes exactly one brand color, its accent, and no other: a paint names a step of the
// accent, never a family, so a second family cannot be written. A volume shows three faces in
// three flat steps, its top the lightest. There is no gradient, glow, shadow, blur, transparency
// or text. Curves stand only where the real thing has them, as arcs of circles on the planes of
// the grid, which the projection makes ellipses.
//
// Every number of the system and of a picture is even or ends in 5, as every measure of PCX is.
// A picture is data: its shapes, planned on the isometric grid. A component draws the data,
// and the tests hold the data to these rules.

// The length of one unit along an axis of the isometric grid, in pixels of the drawing.
export const latticeUnit = 4;

// The only weights of a line, in pixels.
export const lineWeights = [2, 4] as const;

export type LineWeight = (typeof lineWeights)[number];

// Every straight edge runs at a multiple of this angle on the screen, in degrees.
export const angleStep = 15;

// The angle of the two receding axes of the isometric grid, from the horizontal, in degrees.
export const isometricAngle = 30;

// The brand colors a picture may take as its accent, one of them, and only one.
export const colorFamilies = [
  "deep-tech-purple",
  "electric-blue",
  "digital-pink",
  "innovation-yellow",
] as const;

export type ColorFamily = (typeof colorFamilies)[number];

export const shadeSteps = [
  50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
] as const;

export type ShadeStep = (typeof shadeSteps)[number];

// The tones of paper, which change with the theme, so the subject stands clear of the ground and
// of the platform in both: a step of Slate each, set for each theme in devices.css. Its top is
// the lightest, then its face to the left, then the one to the right; a line drawn on paper is
// darker still, and the deep tone is a part of the subject darker than its faces, such as a
// screen. The names here and there are held together by a test.
export const paperTones = [
  "top",
  "left",
  "right",
  "line",
  "edge",
  "deep",
] as const;

export type PaperTone = (typeof paperTones)[number];

// A paint: a tone of paper, the top of the platform, a step of Slate set for each theme in
// devices.css, or a step of the accent of the picture, the same in both themes. A paint never
// names a family, so a picture has the one brand color its drawing names.
export type Paint = { paper: PaperTone } | "platform" | { accent: ShadeStep };

// The CSS value of a paint in a picture of an accent: always a variable of the theme, never a
// typed color.
export const paintValue = function paintValue(
  paint: Paint,
  accent: ColorFamily,
): string {
  if (paint === "platform") {
    return "var(--illustration-platform-top)";
  }
  if ("paper" in paint) {
    return `var(--illustration-paper-${paint.paper})`;
  }
  return `var(--color-${accent}-${String(paint.accent)})`;
};

// The outline of paper: a line round the outer edge of the white tops of a subject, in a tone
// and a weight set for each theme in devices.css. On the dark ground it has no weight, as paper
// stands clear there; on the light ground it keeps white paper crisp on the light page. It is
// drawn under the subject, twice as wide as it shows: the subject covers its inner half and
// every line where a top meets another face, so only its outer edge stays, and a page, a leaf
// or a seam inside the subject never takes a line.
export const paperOutline = {
  stroke: "var(--illustration-paper-outline)",
  weight: "var(--illustration-paper-outline-weight)",
} as const;

// Whether a paint is the top of paper, the one face whose outer edge takes the outline.
export const isPaperFace = function isPaperFace(paint: Paint): boolean {
  return typeof paint === "object" && "paper" in paint && paint.paper === "top";
};

// The shapes of a subject that take the outline: its tops of paper.
export const paperTopsOf = function paperTopsOf(
  drawing: Drawing,
): readonly Shape[] {
  return drawing.subject.filter(
    (shape) => shape.fill !== undefined && isPaperFace(shape.fill),
  );
};

// A number by the rule of the owner: even, or ending in 5. A number with a fraction is held by
// its last digit, so 2.5 and 2.25 pass, and a number that ends in another odd digit does not.
export const isEvenOrFive = function isEvenOrFive(value: number): boolean {
  const lastDigit = Number(String(Math.abs(value)).at(-1));
  return lastDigit % 2 === 0 || lastDigit === 5;
};

// A place on the isometric grid, in units along its three axes: i runs down to the right, j
// runs down to the left and k runs up. The eye looks from where all three grow. The point 0, 0, 0
// is the middle of the top of the platform.
export type LatticePoint = readonly [number, number, number];

export type Point = readonly [number, number];

export type Stroke = { paint: Paint; weight: LineWeight };

// One step of an outline: a straight edge to a place, or a quarter of a circle to it, round a
// center. The two radii of a quarter run along two axes of the grid.
export type OutlineStep =
  { to: LatticePoint } | { to: LatticePoint; center: LatticePoint };

export type Axis = 0 | 1 | 2;

// The shapes of a picture.
// - An outline: a flat face, filled, or a line, of straight edges and quarters of circles.
// - A band of a cylinder round one axis of the grid, from one angle to another, measured in
//   the plane across the axis from the next axis on towards the one after it. Only the part
//   that faces the eye is drawn, so a cylinder never shows its back.
export type Outline = {
  kind: "outline";
  start: LatticePoint;
  steps: readonly OutlineStep[];
  isClosed: boolean;
  fill?: Paint;
  stroke?: Stroke;
};

export type Cylinder = {
  kind: "cylinder";
  axis: Axis;
  center: LatticePoint;
  length: number;
  radius: number;
  from: number;
  to: number;
  fill: Paint;
};

export type Shape = Outline | Cylinder;

// The canvas of every picture, in pixels, the same for all, and the place of the point 0, 0, 0
// on it, the middle of the top of the platform. So the platform stands at one place and one
// size in every picture, centered across the canvas, and the subjects rise from it. The canvas
// is as tall as the tallest subject needs, with the same room over it as under the platform.
export const canvas = { width: 600, height: 420 } as const;

export const platformOrigin: Point = [300, 224];

// The two frames a picture is shown in, as the part of the canvas they show, in pixels. A tall
// subject, which rises over the back corner of the platform, takes the whole canvas. A low one
// takes the low frame, the canvas without the room only a tall subject needs, with as much room
// over the platform as under it. Both end at the foot of the canvas, so two pictures of the
// same width set side by side and aligned at their foot have their platforms on one line.
export const frames = {
  tall: { top: 0, height: 420 },
  low: { top: 44, height: 376 },
} as const;

export type Frame = (typeof frames)[keyof typeof frames];

// The platform, the same in every picture: a square of the grid round the point 0, 0, 0, so
// many units from its middle to each side, and so many units thick, its top at height 0.
export const platform = { half: 40, thickness: 4 } as const;

// The least room, in units, between the foot of the subject and each edge of the platform.
export const platformMargin = 6;

// The finest step of a place on the grid: half a unit, 2 pixels. A place is a whole number of
// these steps, and even or ending in 5 by the rule of the owner, so 2, 2.5 and 0.5 are places
// and three is not. Half a unit serves a thin part, such as the bezel of a phone.
export const latticeStep = 0.5;

// A picture: its one brand color, the shapes of its subject, drawn in order from the back to
// the front after the platform, and what hangs from the subject onto the platform, such as the
// ribbon of a book. The subject stands in the middle of the platform; what hangs from it may
// reach past its foot, but never into the margin.
export type Drawing = {
  accent: ColorFamily;
  subject: readonly Shape[];
  overhang?: readonly Shape[];
};

// A flat face of the grid, filled, through its corners.
export const face = function face(
  corners: readonly LatticePoint[],
  fill: Paint,
): Outline {
  const [start = [0, 0, 0], ...rest] = corners;
  return {
    kind: "outline",
    start,
    steps: rest.map((to) => ({ to })),
    isClosed: true,
    fill,
  };
};

// The three faces of a volume, lightest on top: its top, its face down to the left, where j
// is largest, and its face down to the right, where i is largest.
export type Faces = { top: Paint; left: Paint; right: Paint };

// A range along one axis, from its low end to its high end.
export type Extent = readonly [number, number];

// A flat rectangle at a height with its four corners rounded, a quarter of a circle each, as
// a face or as a line.
export const rectangle = function rectangle(
  along: Extent,
  across: Extent,
  height: number,
  radius: number,
  paint: { fill: Paint } | { stroke: Stroke },
): Outline {
  const [alongFrom, alongTo] = along;
  const [acrossFrom, acrossTo] = across;
  const [nearAlong, farAlong] = [alongFrom + radius, alongTo - radius];
  const [nearAcross, farAcross] = [acrossFrom + radius, acrossTo - radius];
  return {
    kind: "outline",
    start: [nearAlong, acrossFrom, height],
    steps: [
      { to: [farAlong, acrossFrom, height] },
      {
        to: [alongTo, nearAcross, height],
        center: [farAlong, nearAcross, height],
      },
      { to: [alongTo, farAcross, height] },
      {
        to: [farAlong, acrossTo, height],
        center: [farAlong, farAcross, height],
      },
      { to: [nearAlong, acrossTo, height] },
      {
        to: [alongFrom, farAcross, height],
        center: [nearAlong, farAcross, height],
      },
      { to: [alongFrom, nearAcross, height] },
      {
        to: [nearAlong, acrossFrom, height],
        center: [nearAlong, nearAcross, height],
      },
    ],
    isClosed: true,
    ...paint,
  };
};

// A slab lying flat with its four upright corners rounded: its two long sides that look to the
// eye, the round corners between and beside them, each half of a corner in the tone of the side
// it turns to, then its top.
export const slab = function slab(
  along: Extent,
  across: Extent,
  rise: Extent,
  radius: number,
  faces: Faces,
): Shape[] {
  const [alongFrom, alongTo] = along;
  const [acrossFrom, acrossTo] = across;
  const [bottom, top] = rise;
  const [nearAlong, farAlong] = [alongFrom + radius, alongTo - radius];
  const [nearAcross, farAcross] = [acrossFrom + radius, acrossTo - radius];
  const corner = (
    center: LatticePoint,
    from: number,
    to: number,
    fill: Paint,
  ): Cylinder => ({
    kind: "cylinder",
    axis: 2,
    center,
    length: top - bottom,
    radius,
    from,
    to,
    fill,
  });
  return [
    corner([farAlong, nearAcross, bottom], -45, 0, faces.right),
    corner([nearAlong, farAcross, bottom], 90, 135, faces.left),
    face(
      [
        [alongTo, nearAcross, top],
        [alongTo, farAcross, top],
        [alongTo, farAcross, bottom],
        [alongTo, nearAcross, bottom],
      ],
      faces.right,
    ),
    face(
      [
        [nearAlong, acrossTo, top],
        [farAlong, acrossTo, top],
        [farAlong, acrossTo, bottom],
        [nearAlong, acrossTo, bottom],
      ],
      faces.left,
    ),
    corner([farAlong, farAcross, bottom], 0, 45, faces.right),
    corner([farAlong, farAcross, bottom], 45, 90, faces.left),
    rectangle(along, across, top, radius, { fill: faces.top }),
  ];
};

// The steps of the accent on the platform: the hairline round its top, its side to the left and
// its side to the right, darker. Each family takes the steps where its sides read as the brand
// color itself in both themes: the darker steps of yellow turn brown, so yellow takes lighter
// ones.
export const platformSteps: Record<
  ColorFamily,
  { hairline: ShadeStep; left: ShadeStep; right: ShadeStep }
> = {
  "deep-tech-purple": { hairline: 400, left: 600, right: 800 },
  "electric-blue": { hairline: 400, left: 600, right: 800 },
  "digital-pink": { hairline: 400, left: 600, right: 800 },
  "innovation-yellow": { hairline: 400, left: 300, right: 500 },
};

// The radius of the four upright corners of the platform, in units: a soft round, as the
// corners of the mark and of the components are.
export const platformCorner = 4;

// The platform of a picture of an accent: a slab with its corners rounded, its top the quiet
// step of the theme, its two sides in steps of the accent, then the hairline round its top.
const { half, thickness } = platform;

export const platformShapesOf = function platformShapesOf(
  accent: ColorFamily,
): Shape[] {
  const steps = platformSteps[accent];
  return [
    ...slab([-half, half], [-half, half], [-thickness, 0], platformCorner, {
      top: "platform",
      left: { accent: steps.left },
      right: { accent: steps.right },
    }),
    rectangle([-half, half], [-half, half], 0, platformCorner, {
      stroke: { paint: { accent: steps.hairline }, weight: 2 },
    }),
  ];
};

// Every shape of a picture, in the order it is drawn: the platform, what hangs onto it, then
// the subject on it.
export const shapesOf = function shapesOf(drawing: Drawing): readonly Shape[] {
  return [
    ...platformShapesOf(drawing.accent),
    ...(drawing.overhang ?? []),
    ...drawing.subject,
  ];
};

const radians = function radians(degrees: number) {
  return (degrees * Math.PI) / 180;
};

// The step on the screen of one unit along each axis, in pixels. The two receding axes run at
// 30 degrees from the horizontal; the third runs straight up.
export const axisSteps: readonly Point[] = [
  [
    latticeUnit * Math.cos(radians(isometricAngle)),
    latticeUnit * Math.sin(radians(isometricAngle)),
  ],
  [
    -latticeUnit * Math.cos(radians(isometricAngle)),
    latticeUnit * Math.sin(radians(isometricAngle)),
  ],
  [0, -latticeUnit],
];

// The place of a point of the grid on the screen, in pixels.
export const projectPoint = function projectPoint(
  origin: Point,
  point: readonly number[],
): Point {
  let [x, y] = origin;
  for (const axis of [0, 1, 2] as const) {
    x += (point[axis] ?? 0) * (axisSteps[axis]?.[0] ?? 0);
    y += (point[axis] ?? 0) * (axisSteps[axis]?.[1] ?? 0);
  }
  return [x, y];
};

// The two axes across one axis, in order, so an angle across it runs from the first to the
// second.
export const axesAcross = function axesAcross(
  axis: Axis,
): readonly [Axis, Axis] {
  if (axis === 0) {
    return [1, 2];
  }
  if (axis === 1) {
    return [2, 0];
  }
  return [0, 1];
};

// A circle on a plane of the grid, as the projection draws it: an ellipse, given by its two
// radii in pixels and the turn of its long one in degrees. A circle on any plane of the grid
// makes the same ellipse, turned.
const ellipseOf = function ellipseOf(
  first: Point,
  second: Point,
  radius: number,
) {
  const xx = first[0] * first[0] + second[0] * second[0];
  const yy = first[1] * first[1] + second[1] * second[1];
  const xy = first[0] * first[1] + second[0] * second[1];
  const middle = (xx + yy) / 2;
  const spread = Math.hypot((xx - yy) / 2, xy);
  return {
    long: radius * Math.sqrt(middle + spread),
    short: radius * Math.sqrt(middle - spread),
    turn: (Math.atan2(2 * xy, xx - yy) * 90) / Math.PI,
  };
};

// The step on the screen of one unit along a direction of the grid.
const screenStep = function screenStep(direction: readonly number[]): Point {
  return projectPoint([0, 0], direction);
};

// A number of pixels as SVG writes it, to a thousandth.
const written = function written(value: number): string {
  return String(Math.round(value * 1000) / 1000);
};

const place = function place(point: Point): string {
  return `${written(point[0])} ${written(point[1])}`;
};

// An arc of an ellipse as SVG writes it, from the place of one angle of a circle to another,
// given the steps on the screen of its two axes, its center and its radius in units.
const arcCommand = function arcCommand(
  center: Point,
  first: Point,
  second: Point,
  radius: number,
  from: number,
  to: number,
): { start: Point; command: string } {
  const at = (degrees: number): Point => [
    center[0] +
      radius *
        (Math.cos(radians(degrees)) * first[0] +
          Math.sin(radians(degrees)) * second[0]),
    center[1] +
      radius *
        (Math.cos(radians(degrees)) * first[1] +
          Math.sin(radians(degrees)) * second[1]),
  ];
  const ellipse = ellipseOf(first, second, radius);
  // On the screen, where y runs down, the angle grows clockwise when the two axes turn so.
  const isTurnClockwise = first[0] * second[1] - first[1] * second[0] > 0;
  const isClockwise = isTurnClockwise === to > from;
  const isLarge = Math.abs(to - from) > 180;
  return {
    start: at(from),
    command: `A${written(ellipse.long)} ${written(ellipse.short)} ${written(ellipse.turn)} ${isLarge ? 1 : 0} ${isClockwise ? 1 : 0} ${place(at(to))}`,
  };
};

const difference = function difference(
  one: LatticePoint,
  other: LatticePoint,
): number[] {
  return [one[0] - other[0], one[1] - other[1], one[2] - other[2]];
};

// The SVG path of an outline.
export const outlinePath = function outlinePath(
  origin: Point,
  shape: Outline,
): string {
  const parts = [`M${place(projectPoint(origin, shape.start))}`];
  let from = shape.start;
  for (const step of shape.steps) {
    if ("center" in step) {
      const out = difference(from, step.center);
      const back = difference(step.to, step.center);
      const radius = Math.hypot(...out);
      const first = screenStep(out.map((value) => value / radius));
      const second = screenStep(back.map((value) => value / radius));
      parts.push(
        arcCommand(
          projectPoint(origin, step.center),
          first,
          second,
          radius,
          0,
          90,
        ).command,
      );
    } else {
      parts.push(`L${place(projectPoint(origin, step.to))}`);
    }
    from = step.to;
  }
  if (shape.isClosed) {
    parts.push("Z");
  }
  return parts.join(" ");
};

const unitAlong = function unitAlong(axis: Axis): number[] {
  return [0, 1, 2].map((index) => (index === axis ? 1 : 0));
};

// The part of the band of a cylinder that faces the eye, as angles. The face at an angle looks
// to the eye when its direction leans to where all three axes grow, so half the round shows.
export const visibleAngles = function visibleAngles(
  shape: Cylinder,
): readonly [number, number] | undefined {
  // Across any axis, the facing half runs from 45 degrees back to 135 degrees on.
  const [low, high] = [
    Math.min(shape.from, shape.to),
    Math.max(shape.from, shape.to),
  ];
  for (const turn of [-360, 0, 360]) {
    const start = Math.max(low, -45 + turn);
    const end = Math.min(high, 135 + turn);
    if (end > start) {
      return [start, end];
    }
  }
  return undefined;
};

// The SVG path of the part of the band of a cylinder that faces the eye: its arc at one end,
// along it, and its arc at the other end, back.
export const cylinderPath = function cylinderPath(
  origin: Point,
  shape: Cylinder,
): string {
  const angles = visibleAngles(shape);
  if (angles === undefined) {
    return "";
  }
  const [first, second] = axesAcross(shape.axis).map((axis) =>
    screenStep(unitAlong(axis)),
  ) as [Point, Point];
  const near = projectPoint(origin, shape.center);
  const along = screenStep(unitAlong(shape.axis));
  const far: Point = [
    near[0] + along[0] * shape.length,
    near[1] + along[1] * shape.length,
  ];
  const [from, to] = angles;
  const out = arcCommand(near, first, second, shape.radius, from, to);
  const back = arcCommand(far, first, second, shape.radius, to, from);
  return `M${place(out.start)} ${out.command} L${place(back.start)} ${back.command} Z`;
};

// The places of the grid a shape reaches, its arcs sampled every 5 degrees.
export const placesReached = function placesReached(shape: Shape): number[][] {
  if (shape.kind === "outline") {
    const places: number[][] = [[...shape.start]];
    let from = shape.start;
    for (const step of shape.steps) {
      if ("center" in step) {
        const out = difference(from, step.center);
        const back = difference(step.to, step.center);
        for (let degrees = 0; degrees <= 90; degrees += 5) {
          const cosine = Math.cos(radians(degrees));
          const sine = Math.sin(radians(degrees));
          places.push(
            [0, 1, 2].map(
              (axis) =>
                (step.center[axis] ?? 0) +
                cosine * (out[axis] ?? 0) +
                sine * (back[axis] ?? 0),
            ),
          );
        }
      } else {
        places.push([...step.to]);
      }
      from = step.to;
    }
    return places;
  }
  const [first, second] = axesAcross(shape.axis);
  const places: number[][] = [];
  for (const end of [0, shape.length]) {
    for (let degrees = shape.from; degrees <= shape.to; degrees += 5) {
      const point = [...shape.center];
      point[shape.axis] = (point[shape.axis] ?? 0) + end;
      point[first] =
        (point[first] ?? 0) + shape.radius * Math.cos(radians(degrees));
      point[second] =
        (point[second] ?? 0) + shape.radius * Math.sin(radians(degrees));
      places.push(point);
    }
  }
  return places;
};

// The box of a picture on its canvas, in pixels.
export const boundsOf = function boundsOf(drawing: Drawing) {
  const places = shapesOf(drawing).flatMap((shape) =>
    placesReached(shape).map((point) => projectPoint(platformOrigin, point)),
  );
  const across = places.map((point) => point[0]);
  const down = places.map((point) => point[1]);
  return {
    left: Math.min(...across),
    right: Math.max(...across),
    top: Math.min(...down),
    bottom: Math.max(...down),
  };
};

// The foot of some shapes: the box they reach on the plane of the platform, in units.
export const footOf = function footOf(shapes: readonly Shape[]) {
  const places = shapes.flatMap((shape) => placesReached(shape));
  const along = places.map((point) => point[0] ?? 0);
  const across = places.map((point) => point[1] ?? 0);
  return {
    iFrom: Math.min(...along),
    iTo: Math.max(...along),
    jFrom: Math.min(...across),
    jTo: Math.max(...across),
  };
};

// The frame of a picture: the low one when nothing of it rises over the top of the low frame.
export const frameOf = function frameOf(drawing: Drawing): Frame {
  return boundsOf(drawing).top >= frames.low.top ? frames.low : frames.tall;
};

// The paints of a picture, each once.
export const paintsOf = function paintsOf(drawing: Drawing): Paint[] {
  const paints = shapesOf(drawing).flatMap((shape): Paint[] => {
    if (shape.kind === "cylinder") {
      return [shape.fill];
    }
    return [
      ...(shape.fill ? [shape.fill] : []),
      ...(shape.stroke ? [shape.stroke.paint] : []),
    ];
  });
  const seen = new Set<string>();
  return paints.filter((paint) => {
    const value = paintValue(paint, drawing.accent);
    if (seen.has(value)) {
      return false;
    }
    seen.add(value);
    return true;
  });
};

// The brand colors a picture paints with, each once, read from the values of its paints.
export const familiesOf = function familiesOf(drawing: Drawing): ColorFamily[] {
  const families = paintsOf(drawing).flatMap((paint) => {
    const value = paintValue(paint, drawing.accent);
    return colorFamilies.filter((family) =>
      value.startsWith(`var(--color-${family}-`),
    );
  });
  return [...new Set(families)];
};
