import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { camera } from "../source/illustration/camera-drawing.ts";
import {
  openBook,
  writingRows,
} from "../source/illustration/open-book-drawing.ts";
import { arch, handle, paper, stadium } from "../source/illustration/parts.ts";
import { phone } from "../source/illustration/phone-drawing.ts";
import {
  angleStep,
  boundsOf,
  canvas,
  colorFamilies,
  familiesOf,
  footOf,
  isEvenOrFive,
  isometricAngle,
  latticeUnit,
  lineWeights,
  paintsOf,
  paintValue,
  paperTones,
  platform,
  platformMargin,
  platformOrigin,
  latticeStep,
  platformShapesOf,
  platformSteps,
  platformCorner,
  frames,
  frameOf,
  paperTopsOf,
  projectPoint,
  shadeSteps,
  shapesOf,
} from "../source/illustration/rules.ts";
import type {
  Drawing,
  LatticePoint,
  Outline,
  Shape,
} from "../source/illustration/rules.ts";

// The illustrations are drawn by rule, in one style: isometric. Each is one subject on the one
// platform, in the tones of paper and the steps of exactly one brand color, with lines of two
// weights, curves only as quarters of circles on the planes of the grid, and no background,
// gradient, shadow, transparency or text. Every number is even or ends in 5, the subject stands
// in the middle of its platform, and the whole in the middle of its canvas. These tests hold
// every picture to those rules, so a new one keeps them on the day it is added.

const folder = new URL("../source/illustration/", import.meta.url);
const files = readdirSync(folder).toSorted();
// The sources of the pictures, without their comments, which may name what a picture avoids.
const sources = files.map((file) => ({
  file,
  text: readFileSync(new URL(file, folder), "utf8")
    .replaceAll(/\/\*[\s\S]*?\*\//g, "")
    .replaceAll(/^\s*\/\/.*$/gm, ""),
}));

const drawings: readonly Drawing[] = [openBook, phone, camera];
// The pictures, and the sample of the parts, for the rules of the grid alone.

// A thousandth of a pixel or a unit, for the places that a sine or a square root computes.
const nearly = 0.002;

const outlines = function outlines(drawing: Drawing): Outline[] {
  return shapesOf(drawing).filter(
    (shape): shape is Outline => shape.kind === "outline",
  );
};

// The places of the grid a shape names.
const latticePointsOf = function latticePointsOf(shape: Shape): LatticePoint[] {
  if (shape.kind === "cylinder") {
    return [shape.center];
  }
  return [
    shape.start,
    ...shape.steps.flatMap((step) =>
      "center" in step ? [step.to, step.center] : [step.to],
    ),
  ];
};

const corners = function corners(shape: Outline): LatticePoint[] {
  return [shape.start, ...shape.steps.map((step) => step.to)];
};

test("the illustrations draw with no gradient, effect, transparency, text or image", () => {
  for (const { file, text } of sources) {
    assert.doesNotMatch(
      text,
      /gradient|<filter|\bfilter[=:]|shadow|blur|opacity|transparent|rgba|hsla|color-mix|<mask|clipPath|<text|<image|<pattern|<rect/i,
      file,
    );
  }
});

test("the illustrations type no color: every color is a variable of the theme", () => {
  for (const { file, text } of sources) {
    assert.doesNotMatch(text, /#[\da-f]{3,8}\b/i, file);
    assert.doesNotMatch(text, /\b(?:rgb|hsl|oklch|oklab)\(/i, file);
  }
  for (const drawing of drawings) {
    for (const paint of paintsOf(drawing)) {
      assert.match(
        paintValue(paint, drawing.accent),
        /^var\(--(?:illustration-platform-top|illustration-paper-[a-z]+|color-[a-z-]+-\d+)\)$/,
      );
    }
  }
});

test("a picture takes exactly one brand color, its accent, and never a second", () => {
  for (const drawing of drawings) {
    assert.ok(colorFamilies.includes(drawing.accent), drawing.accent);
    assert.deepEqual(familiesOf(drawing), [drawing.accent]);
    for (const paint of paintsOf(drawing)) {
      if (typeof paint === "object" && "accent" in paint) {
        assert.ok(shadeSteps.includes(paint.accent), String(paint.accent));
      }
    }
  }
  // A paint names a step of the accent and never a family, so no source names a second one.
  for (const { file, text } of sources) {
    assert.doesNotMatch(text, /family:/, file);
  }
  // The three pictures of the first proof take three different colors.
  const firstProof = [openBook, phone, camera].map((drawing) => drawing.accent);
  assert.equal(new Set(firstProof).size, firstProof.length);
});

test("every picture file of the package is held by these tests", () => {
  // A new picture file must join the list above, so no picture skips the rules.
  const pictureFiles = files.filter((file) => file.endsWith("-drawing.ts"));
  assert.equal(pictureFiles.length, drawings.length, pictureFiles.join(", "));
});

test("every picture stands on the one platform, the same in all of them but its accent", () => {
  const { half, thickness } = platform;
  for (const value of [half, thickness, platformMargin, platformCorner]) {
    assert.ok(Number.isInteger(value) && isEvenOrFive(value), String(value));
  }
  // Two platforms of two accents differ in their paints alone.
  const shapeOnly = (shapes: readonly Shape[]) =>
    JSON.stringify(shapes).replaceAll(/"accent":\d+/g, "");
  for (const drawing of drawings) {
    const own = platformShapesOf(drawing.accent);
    const shapes = shapesOf(drawing);
    assert.deepEqual(shapes.slice(0, own.length), own);
    assert.equal(shapeOnly(own), shapeOnly(platformShapesOf("electric-blue")));
  }
  // Its top is the quiet step of the theme, with a hairline of the accent round it, a rounded
  // rectangle as its top is, and its side to the left lighter than its side to the right.
  for (const family of colorFamilies) {
    const shapes = platformShapesOf(family);
    const steps = platformSteps[family];
    assert.ok(steps.left < steps.right, family);
    const top = shapes.at(-2);
    const hairline = shapes.at(-1);
    assert.ok(top?.kind === "outline" && top.fill === "platform");
    assert.ok(hairline?.kind === "outline" && hairline.isClosed);
    assert.deepEqual(hairline.stroke, {
      paint: { accent: steps.hairline },
      weight: 2,
    });
    assert.deepEqual(corners(hairline), corners(top));
    const fills = shapes.flatMap((shape) =>
      shape.kind === "cylinder" ? [shape.fill] : shape.fill ? [shape.fill] : [],
    );
    for (const fill of fills) {
      assert.ok(
        fill === "platform" ||
          (typeof fill === "object" &&
            "accent" in fill &&
            [steps.left, steps.right].includes(fill.accent)),
        JSON.stringify(fill),
      );
    }
  }
  // Yellow turns brown in its darker steps, so its sides stay in the light half of its scale.
  assert.ok(platformSteps["innovation-yellow"].right <= 500);
  for (const value of [canvas.width, canvas.height]) {
    assert.ok(isEvenOrFive(value), String(value));
  }
});

test("a low subject takes the low frame, a tall one the whole canvas, both to its foot", () => {
  for (const frame of Object.values(frames)) {
    for (const value of [frame.top, frame.height]) {
      assert.ok(isEvenOrFive(value), String(value));
    }
    assert.equal(frame.top + frame.height, canvas.height);
  }
  // The low frame keeps as much room over the platform as the canvas keeps under it.
  const platformBounds = boundsOf({ accent: "electric-blue", subject: [] });
  assert.ok(
    Math.abs(
      platformBounds.top -
        frames.low.top -
        (canvas.height - platformBounds.bottom),
    ) <= latticeUnit,
  );
  assert.equal(frameOf(openBook), frames.low);
  assert.equal(frameOf(phone), frames.low);
  assert.equal(frameOf(camera), frames.tall);
  for (const drawing of drawings) {
    const frame = frameOf(drawing);
    assert.ok(boundsOf(drawing).top >= frame.top, JSON.stringify(frame));
  }
});

// A sample of the parts that only a few subjects take: a line with round ends, half a ring and
// the handle of a cup, held to the same rules of the grid as a picture.
const partsSample: Drawing = {
  accent: "electric-blue",
  subject: [
    stadium(2, [-10, -8.5, 0], [-10, 8.5, 0], 1.5, paper.line),
    stadium(2, [4, -10, 0], [20, -10, 0], 0.5, paper.line),
    arch(1, [0, 0, 10], 0, 6, 4, paper.left),
    ...handle([14, 0, 16], 12, 8, 2),
  ],
};

const everyDrawing: readonly Drawing[] = [...drawings, partsSample];

test("a line with round ends is two straight sides and two round ends of two quarters each", () => {
  const line = stadium(2, [-10, -8.5, 0], [-10, 8.5, 0], 1.5, paper.line);
  assert.equal(line.isClosed, true);
  assert.equal(line.steps.filter((step) => "center" in step).length, 4);
  assert.deepEqual(footOf([line]), {
    iFrom: -11.5,
    iTo: -8.5,
    jFrom: -10,
    jTo: 10,
  });
  const ring = arch(1, [0, 0, 10], 0, 6, 4, paper.left);
  assert.deepEqual(footOf([ring]), { iFrom: 0, iTo: 6, jFrom: 0, jTo: 0 });
});

test("the subject and what hangs from it stand on the platform, inside the margin", () => {
  const room = platform.half - platformMargin;
  for (const drawing of drawings) {
    const shapes = [...drawing.subject, ...(drawing.overhang ?? [])];
    const foot = footOf(shapes);
    assert.ok(foot.iFrom >= -room - nearly && foot.iTo <= room + nearly);
    assert.ok(foot.jFrom >= -room - nearly && foot.jTo <= room + nearly);
    // Nothing of the subject goes below the top of the platform, and what hangs from it lies
    // on that top.
    for (const shape of drawing.subject) {
      for (const point of latticePointsOf(shape)) {
        assert.ok(point[2] >= 0, point.join(", "));
      }
    }
    for (const shape of drawing.overhang ?? []) {
      for (const point of latticePointsOf(shape)) {
        assert.equal(point[2], 0, point.join(", "));
      }
    }
  }
});

test("the subject stands in the middle of its platform", () => {
  for (const drawing of drawings) {
    const foot = footOf(drawing.subject);
    assert.ok(Math.abs(foot.iFrom + foot.iTo) < nearly, JSON.stringify(foot));
    assert.ok(Math.abs(foot.jFrom + foot.jTo) < nearly, JSON.stringify(foot));
  }
});

test("the subject is large: its foot takes most of the platform along one side", () => {
  for (const drawing of drawings) {
    const foot = footOf(drawing.subject);
    const longest = Math.max(foot.iTo - foot.iFrom, foot.jTo - foot.jFrom);
    assert.ok(longest >= platform.half * 1.5, String(longest));
  }
});

test("the platform stands at one place on the canvas, centered across it, the subject over it", () => {
  // The middle of the top of the platform is the same point of every canvas.
  assert.equal(platformOrigin[0], canvas.width / 2);
  for (const value of platformOrigin) {
    assert.ok(isEvenOrFive(value), String(value));
  }
  const platformBounds = boundsOf({ accent: "electric-blue", subject: [] });
  assert.ok(
    Math.abs(
      (platformBounds.left + platformBounds.right) / 2 - canvas.width / 2,
    ) < nearly,
  );
  const tops: number[] = [];
  for (const drawing of drawings) {
    const bounds = boundsOf(drawing);
    // Every picture keeps inside the canvas, and its platform is where every other one is.
    assert.ok(bounds.left >= 0 && bounds.top >= 0, JSON.stringify(bounds));
    assert.ok(bounds.right <= canvas.width && bounds.bottom <= canvas.height);
    assert.ok(Math.abs(bounds.bottom - platformBounds.bottom) < nearly);
    assert.ok(Math.abs(bounds.left - platformBounds.left) < nearly);
    assert.ok(Math.abs(bounds.right - platformBounds.right) < nearly);
    tops.push(bounds.top);
  }
  // The tallest subject has as much room over it as the platform has under it.
  const room = canvas.height - platformBounds.bottom;
  assert.ok(Math.abs(Math.min(...tops) - room) <= latticeUnit, String(tops));
});

test("a line has one of the two weights, and a shape is a face or a line", () => {
  for (const drawing of drawings) {
    for (const shape of outlines(drawing)) {
      if (shape.stroke) {
        assert.ok(lineWeights.includes(shape.stroke.weight));
      }
      assert.ok(Boolean(shape.fill) !== Boolean(shape.stroke));
    }
  }
});

test("every place is a whole number of half units of the grid, even or ending in 5", () => {
  for (const drawing of everyDrawing) {
    for (const shape of shapesOf(drawing)) {
      for (const point of latticePointsOf(shape)) {
        for (const value of point) {
          assert.ok(Number.isInteger(value / latticeStep), String(value));
          assert.ok(
            isEvenOrFive(value),
            `${String(value)} in ${point.join(", ")}`,
          );
        }
      }
      if (shape.kind === "cylinder") {
        for (const value of [
          shape.length,
          shape.radius,
          shape.from,
          shape.to,
        ]) {
          assert.ok(
            Number.isInteger(value / latticeStep) && isEvenOrFive(value),
            String(value),
          );
        }
      }
    }
  }
});

test("every number of the system and of a picture is even or ends in 5", () => {
  const numbers = [
    latticeUnit,
    ...lineWeights,
    angleStep,
    isometricAngle,
    canvas.width,
    canvas.height,
    platform.half,
    platform.thickness,
    platformMargin,
    ...writingRows,
    ...platformOrigin,
    latticeStep,
  ];
  for (const value of numbers) {
    assert.ok(isEvenOrFive(value), String(value));
  }
  assert.ok(isEvenOrFive(2.5));
  assert.ok(!isEvenOrFive(3));
});

test("the grid is isometric: its receding axes run at 30 degrees", () => {
  const [alongI, alongJ, up] = [
    projectPoint([0, 0], [1, 0, 0]),
    projectPoint([0, 0], [0, 1, 0]),
    projectPoint([0, 0], [0, 0, 1]),
  ];
  for (const [x, y] of [alongI, alongJ]) {
    assert.ok(Math.abs(Math.hypot(x, y) - latticeUnit) < nearly);
    assert.ok(
      Math.abs((Math.atan2(y, Math.abs(x)) * 180) / Math.PI - isometricAngle) <
        nearly,
    );
  }
  assert.deepEqual(up, [0, -latticeUnit]);
});

test("a straight edge runs at a multiple of 15 degrees on the screen", () => {
  for (const drawing of everyDrawing) {
    for (const shape of outlines(drawing)) {
      let from = shape.start;
      for (const step of shape.steps) {
        if (!("center" in step)) {
          const [x1, y1] = projectPoint(platformOrigin, from);
          const [x2, y2] = projectPoint(platformOrigin, step.to);
          const degrees = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
          const off = Math.abs(
            degrees / angleStep - Math.round(degrees / angleStep),
          );
          assert.ok(
            off * angleStep < nearly,
            `${from.join(", ")} to ${step.to.join(", ")}`,
          );
        }
        from = step.to;
      }
    }
  }
});

test("a curve is a quarter of a circle on a plane of the grid", () => {
  for (const drawing of everyDrawing) {
    for (const shape of outlines(drawing)) {
      let from = shape.start;
      for (const step of shape.steps) {
        if ("center" in step) {
          const out = from.map(
            (value, axis) => value - (step.center[axis] ?? 0),
          );
          const back = step.to.map(
            (value, axis) => value - (step.center[axis] ?? 0),
          );
          // Each radius runs along one axis, the two along two different axes, as long.
          const outAxes = out.filter((value) => value !== 0);
          const axesBack = back.filter((value) => value !== 0);
          assert.equal(outAxes.length, 1);
          assert.equal(axesBack.length, 1);
          assert.equal(Math.abs(outAxes[0] ?? 0), Math.abs(axesBack[0] ?? 0));
          assert.notEqual(
            out.findIndex((value) => value !== 0),
            back.findIndex((value) => value !== 0),
          );
        }
        from = step.to;
      }
    }
    for (const shape of shapesOf(drawing)) {
      if (shape.kind === "cylinder") {
        assert.equal(Math.abs(shape.from % 45), 0);
        assert.equal(Math.abs(shape.to % 45), 0);
      }
    }
  }
});

test("a face is flat: all its corners stand on one plane of the grid", () => {
  for (const drawing of everyDrawing) {
    for (const shape of outlines(drawing)) {
      if (shape.fill === undefined) {
        continue;
      }
      const points = corners(shape);
      const isOnPlane = [0, 1, 2].some((axis) =>
        points.every((point) => point[axis] === points[0]?.[axis]),
      );
      assert.ok(isOnPlane, points.map((point) => point.join(" ")).join(" / "));
    }
  }
});

test("paper and the platform have a tone for each theme, paper lightest on top", () => {
  const styles = readFileSync(
    new URL("../source/devices.css", import.meta.url),
    "utf8",
  );
  const themes = [
    ...styles.matchAll(/(\[data-theme="(?:dark|light)"\]) \{([^}]*)\}/g),
  ];
  assert.equal(themes.length, 2);
  const platformTops: number[] = [];
  for (const [, theme = "", body = ""] of themes) {
    const steps = Object.fromEntries(
      [
        ...body.matchAll(
          /--illustration-paper-((?!outline)[a-z]+): var\(--color-slate-(\d+)\);/g,
        ),
      ].map(([, tone = "", step = ""]) => [tone, Number(step)]),
    );
    assert.deepEqual(
      Object.keys(steps).toSorted(),
      [...paperTones].toSorted(),
      theme,
    );
    const [top = 0, left = 0, right = 0, line = 0, edge = 0, deep = 0] =
      paperTones.map((tone) => steps[tone] ?? 0);
    assert.ok(top < left && left < right, theme);
    assert.ok(line > top && edge > right && deep > edge, theme);
    const platformStep = Number(
      /--illustration-platform-top: var\(--color-slate-(\d+)\);/.exec(
        body,
      )?.[1],
    );
    // The top of the platform is a step of its own, never the tone of the top of paper.
    assert.ok(Number.isInteger(platformStep) && platformStep !== top, theme);
    platformTops.push(platformStep);
  }
  // The outline of paper has no weight on the dark ground, and one of the two weights on the
  // light one.
  const [themeDark = "", themeLight = ""] = themes.map(
    ([, , body = ""]) => body,
  );
  assert.match(themeDark, /--illustration-paper-outline-weight: 0;/);
  assert.match(
    themeLight,
    /--illustration-paper-outline-weight: calc\(var\(--line-strong\) \* 2\);/,
  );
  for (const body of [themeDark, themeLight]) {
    assert.match(
      body,
      /--illustration-paper-outline: var\(--color-slate-\d+\);/,
    );
  }
  // Dark on the dark ground, light on the light ground.
  const [dark = 0, light = 0] = platformTops;
  assert.ok(dark > 500 && light < 500);
  assert.deepEqual(paper.top, { paper: "top" });
});

test("the outline of paper goes round the tops of paper of the subject, and nothing else", () => {
  for (const drawing of drawings) {
    const outlined = paperTopsOf(drawing);
    assert.ok(outlined.length > 0);
    for (const shape of outlined) {
      assert.ok(drawing.subject.includes(shape));
      assert.deepEqual(shape.fill, { paper: "top" });
    }
  }
});

test("each picture is a component that draws its data, named or hidden from a screen reader", () => {
  const read = (file: string) => readFileSync(new URL(file, folder), "utf8");
  assert.match(read("open-book.tsx"), /drawing=\{openBook\}/);
  assert.match(read("phone.tsx"), /drawing=\{phone\}/);
  assert.match(read("camera.tsx"), /drawing=\{camera\}/);
  const drawing = read("drawing.tsx");
  assert.match(drawing, /shapesOf\(drawing\)/);
  assert.match(drawing, /role=\{isNamed \? "img" : undefined\}/);
  assert.match(drawing, /aria-label=\{isNamed \? title : undefined\}/);
  assert.match(drawing, /aria-hidden=\{isNamed \? undefined : true\}/);
});
