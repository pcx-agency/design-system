import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import {
  breakpoints,
  continuousScale,
  frameMeasures,
  frameWidth,
  durations,
  focusRoom,
  layoutDocument,
  lineMeasures,
  measureAt,
  radii,
  spaces,
  spaceUnit,
} from "../source/layout.ts";
import type { Breakpoint, FrameMeasure } from "../source/layout.ts";
import { layoutData, themeCss } from "../source/outputs.ts";
import { tailwindcssScales } from "../source/tailwind.ts";

test("the unit of space and the corners come from the installed tailwindcss package", () => {
  const document = layoutDocument();
  const scales = tailwindcssScales();
  assert.equal(spaceUnit(document), scales.unit);
  assert.ok(scales.unit > 0);
  assert.ok(scales.radii.length > 0);
});

test("every step of space is a whole number of units, named for its size, and the steps rise", () => {
  const document = layoutDocument();
  const unit = spaceUnit(document);
  const steps = spaces(document);
  assert.ok(steps.length > 0);
  steps.forEach((step, index) => {
    assert.ok(Number.isInteger(step.pixels / unit), `space.${step.key}`);
    assert.equal(step.key, String(step.pixels), `space.${step.key}`);
    const before = steps[index - 1];
    if (before) {
      assert.ok(before.pixels < step.pixels, `space.${step.key} rises`);
    }
  });
});

test("every size a person reads is an even number of pixels", () => {
  const document = layoutDocument();
  const sizes: [string, number][] = [
    ...spaces(document).map((step): [string, number] => [
      `space.${step.key}`,
      step.pixels,
    ]),
    ...breakpoints(document).map((breakpoint): [string, number] => [
      `breakpoint.${breakpoint.key}`,
      breakpoint.upTo,
    ]),
    ["frame.width", frameWidth(document)],
    ...frameMeasures(document).flatMap((measure): [string, number][] => [
      [`frame.${measure.key}`, measure.pixels],
      ...measure.changes.map((change): [string, number] => [
        `frame.${measure.key} up to ${change.breakpoint}`,
        change.pixels,
      ]),
    ]),
    ...radii(document).map((radius): [string, number] => [
      `radius.${radius.key}`,
      radius.pixels,
    ]),
  ];
  for (const [name, pixels] of sizes) {
    assert.equal(pixels % 2, 0, name);
  }
});

test("the widths rise, and the frame has its full measures before it stops growing", () => {
  const document = layoutDocument();
  const widths = breakpoints(document);
  assert.ok(widths.length > 0);
  widths.forEach((width, index) => {
    const before = widths[index - 1];
    if (before) {
      assert.ok(before.upTo < width.upTo, `breakpoint.${width.key} rises`);
    }
  });
  // A window as wide as the frame is wider than every width that changes a measure.
  for (const measure of frameMeasures(document)) {
    for (const change of measure.changes) {
      const width = widths.find((entry) => entry.key === change.breakpoint);
      assert.ok(
        (width?.upTo ?? Infinity) < frameWidth(document),
        `frame.${measure.key} up to ${change.breakpoint}`,
      );
    }
  }
});

test("of the widths that name a measure, the narrowest that covers the window wins", () => {
  const widths: Breakpoint[] = [
    { key: "small", name: "Small", description: "", upTo: 200 },
    { key: "middle", name: "Middle", description: "", upTo: 400 },
    { key: "large", name: "Large", description: "", upTo: 600 },
  ];
  const measure: FrameMeasure = {
    key: "margin",
    name: "Margin",
    description: "",
    utility: "",
    pixels: 40,
    changes: [
      { breakpoint: "large", pixels: 24 },
      { breakpoint: "small", pixels: 12 },
    ],
  };
  assert.equal(measureAt(measure, widths, "small"), 12);
  assert.equal(measureAt(measure, widths, "middle"), 24);
  assert.equal(measureAt(measure, widths, "large"), 24);
  assert.throws(() => measureAt(measure, widths, "other"));
});

test("no measure of the frame grows as the window narrows", () => {
  const document = layoutDocument();
  const widths = breakpoints(document);
  for (const measure of frameMeasures(document)) {
    const values = [
      ...widths.map((width) => measureAt(measure, widths, width.key)),
      measure.pixels,
    ];
    values.forEach((value, index) => {
      const narrower = values[index - 1];
      if (narrower !== undefined) {
        assert.ok(narrower <= value, `frame.${measure.key}`);
      }
    });
  }
});

test("a corner points at one of Tailwind's steps, or it is full", () => {
  const steps = new Map(tailwindcssScales().radii);
  const corners = radii(layoutDocument());
  assert.ok(corners.length > 0);
  for (const corner of corners) {
    if (!corner.isFull) {
      assert.ok(corner.step !== null, `radius.${corner.key} has a step`);
      assert.equal(
        steps.get(corner.step ?? ""),
        corner.pixels,
        `radius.${corner.key}`,
      );
    }
  }
});

test("a continuous corner grows where the browser draws it, and has a nested utility", () => {
  const css = themeCss();
  const continuous = radii(layoutDocument()).filter(
    (corner) => corner.isContinuous,
  );
  assert.ok(continuous.length > 0);
  assert.ok(css.includes("--corner-scale: 1;"));
  assert.ok(css.includes(`--corner-scale: ${continuousScale};`));
  for (const corner of continuous) {
    assert.ok(!corner.isFull, `radius.${corner.key} is not full`);
    assert.ok(
      css.includes(
        `--radius-${corner.key}: calc(var(--radius-${corner.step}) * var(--corner-scale));`,
      ),
      `radius.${corner.key} grows`,
    );
    assert.ok(
      css.includes(`@utility rounded-${corner.key} {`),
      `radius.${corner.key} has its shape`,
    );
    assert.ok(
      css.includes(`@utility rounded-${corner.key}-in-* {`),
      `radius.${corner.key} has a nested utility`,
    );
  }
});

test("the scale makes a squircle cut as much off a corner as a circle does", () => {
  const circle = 1 - 2 ** (-1 / 2);
  const squircle = 1 - 2 ** (-1 / 4);
  assert.ok(Math.abs(continuousScale - circle / squircle) < 0.005);
});

test("the theme gives every layout token its variable", () => {
  const document = layoutDocument();
  const css = themeCss();
  for (const width of breakpoints(document)) {
    assert.ok(
      css.includes(`--breakpoint-${width.key}: ${width.upTo + 1}px;`),
      `breakpoint.${width.key}`,
    );
  }
  assert.ok(css.includes(`--container-frame: ${frameWidth(document)}px;`));
  for (const measure of frameMeasures(document)) {
    assert.ok(
      css.includes(`--frame-${measure.key}: ${measure.pixels}px;`),
      `frame.${measure.key}`,
    );
    assert.ok(
      css.includes(
        `--spacing-frame-${measure.key}: var(--frame-${measure.key});`,
      ),
      `frame.${measure.key} utility`,
    );
  }
  for (const corner of radii(document)) {
    assert.ok(css.includes(`--radius-${corner.key}: `), `radius.${corner.key}`);
  }
  for (const line of lineMeasures(document)) {
    assert.ok(
      css.includes(`--line-${line.key}: ${line.pixels}px;`),
      `line.${line.key}`,
    );
  }
  for (const duration of durations(document)) {
    assert.ok(
      css.includes(
        `--transition-duration-${duration.key}: ${duration.milliseconds}ms;`,
      ),
      `duration.${duration.key}`,
    );
  }
});

test("the theme and the data module hold the room of the focus outline", () => {
  const css = themeCss();
  const room = focusRoom(layoutDocument());
  const data = layoutData();
  assert.ok(css.includes(`--outline-offset-focus: ${room.offset}px;`));
  assert.equal(data.focus.offset, room.offset);
  assert.equal(data.focus.utility, "outline-offset-focus");
  assert.ok(room.insets.length > 0);
  for (const inset of room.insets) {
    // The name of an inset is its size in pixels, as the name of a step of space is.
    assert.equal(inset.key, String(inset.pixels));
    assert.ok(
      css.includes(
        `--outline-offset-focus-in-${inset.key}: -${inset.pixels}px;`,
      ),
      inset.key,
    );
    assert.equal(data.focus.insets[inset.key]?.pixels, inset.pixels);
    assert.equal(
      data.focus.insets[inset.key]?.utility,
      `outline-offset-focus-in-${inset.key}`,
    );
  }
});

test("the data module names each time of motion with its utility and its variable", () => {
  const data = layoutData();
  const times = durations(layoutDocument());
  assert.deepEqual(
    Object.keys(data.durations),
    times.map((time) => time.key),
  );
  for (const time of times) {
    const entry = data.durations[time.key];
    assert.equal(entry?.milliseconds, time.milliseconds, time.key);
    assert.equal(entry?.utility, `duration-${time.key}`, time.key);
    assert.equal(
      entry?.css,
      `var(--transition-duration-${time.key})`,
      time.key,
    );
  }
});

test("the devices take the weight of a line and the length of a dash from the tokens", () => {
  const devices = readFileSync(
    new URL("../source/devices.css", import.meta.url),
    "utf8",
  ).replaceAll(/\/\*[\s\S]*?\*\//g, "");
  for (const line of lineMeasures(layoutDocument())) {
    assert.doesNotMatch(
      devices,
      new RegExp(`(?<![\\d.])${line.pixels}px`),
      `devices.css types the ${line.name} line`,
    );
    assert.ok(devices.includes(`var(--line-${line.key})`), line.key);
  }
});

test("the hatch is a plain gradient with no stroke in a corner, so Firefox draws its lines", () => {
  const devices = readFileSync(
    new URL("../source/devices.css", import.meta.url),
    "utf8",
  ).replaceAll(/\/\*[\s\S]*?\*\//g, "");
  const hatch = devices.slice(
    devices.indexOf("@utility hatch {"),
    devices.indexOf("@utility hatch-neutral {"),
  );
  // Firefox draws a repeating gradient in a small tile as dots.
  assert.ok(
    !devices.includes("repeating-linear-gradient"),
    "no repeating gradient",
  );
  assert.match(hatch, /background-image: linear-gradient\(\s*315deg,/);
  // A stroke that starts where the gradient starts stands in the corner of a tile, and
  // Firefox draws it as a dot. So every stop is a share of the way, less or more half a line.
  const stops = [
    ...hatch.matchAll(/calc\((\d+)% ([+-]) var\(--hatch-half\)\)/g),
  ];
  assert.equal(stops.length, 8, "every stop is written out");
  assert.deepEqual(
    [...new Set(stops.map((stop) => stop[1]))],
    ["25", "75"],
    "the strokes cross the middle of the edges of a tile",
  );
  assert.match(hatch, /--hatch-half: calc\(var\(--line-hairline\) \/ 2\);/);
});

test("the data module shows the frame at every width, for every measure", () => {
  const data = layoutData();
  const keys = data.frame.measures.map((measure) => measure.key);
  assert.ok(keys.length > 0);
  for (const width of data.breakpoints) {
    assert.deepEqual(Object.keys(width.frame), keys, width.key);
    assert.equal(width.variant, `max-${width.key}`);
  }
  for (const step of data.spaces) {
    assert.equal(step.units * data.unit, step.pixels, step.key);
  }
});

test("every measures file that counts in the unit of space reads it from the tokens", () => {
  const folder = new URL("../source/components/", import.meta.url);
  const typed = readdirSync(folder)
    .filter((name) => name.endsWith("-measures.ts"))
    .filter((name) =>
      /^\s*unit: \d/m.test(readFileSync(new URL(name, folder), "utf8")),
    );
  assert.deepEqual(typed, []);
});
