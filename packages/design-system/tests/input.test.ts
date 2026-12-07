import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { typography } from "../generated/typography.ts";
import { contrastRatio } from "../source/color-math.ts";
import { inputMeasures as measures } from "../source/components/input-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the input, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/input.tsx", import.meta.url),
  "utf8",
);

const [, baseText = ""] = /cva\(\s*"([^"]+)"/.exec(source) ?? [];
const base = baseText.split(" ");

// The classes of one size.
const sizeClasses = function sizeClasses(key: string): string[] {
  const [, classes = ""] =
    new RegExp(`\\b${key}:\\s*"([^"]+)"`).exec(
      source.slice(source.indexOf("size:")),
    ) ?? [];
  return classes.split(" ");
};

test("the measures hold the heights and the room at the sides of every size", () => {
  const keys = ["small", "default", "large"] as const;
  for (const key of keys) {
    const classes = sizeClasses(key);
    const height = classes.find((name) => /^h-\d+$/.test(name));
    const room = classes.find((name) => /^px-\d+$/.test(name));
    assert.equal(
      Number(height?.slice(2)) * measures.unit,
      measures.heights[key],
      key,
    );
    assert.equal(
      Number(room?.slice(3)) * measures.unit,
      measures.paddingX[key],
      key,
    );
  }
  assert.deepEqual(Object.values(measures.heights), [32, 40, 48]);
});

test("the default size is the default of the button", () => {
  assert.match(source, /defaultVariants:\s*\{\s*size: "default"/);
});

test("on a touch screen the letters of the small size are never under 16 pixels", () => {
  assert.ok(sizeClasses("small").includes("pointer-coarse:text-body"));
  assert.ok(sizeClasses("default").includes("text-body"));
  assert.ok(sizeClasses("large").includes("text-sub-heading/7"));
});

// The fault this names: the large size took the letters of a sub-heading as they are, so a
// large field was heavier than the other two, its letters stood closer, and so did its lines.
test("the letters of a field have one weight and one spacing at every size", () => {
  const styleOf = (key: string) =>
    typography.styles.find((style) => style.key === key);
  const medium = typography.weights.find((weight) => weight.key === "medium");
  assert.equal(medium?.value, 500);
  // The small and the default size take their letters from a text style of running text.
  for (const [size, key] of [
    ["small", "small"],
    ["default", "body"],
  ] as const) {
    const style = styleOf(key);
    assert.equal(style?.weightValue, 500, size);
    assert.equal(style?.letterSpacingEm, 0, size);
    assert.equal(style?.lineHeightPixels, measures.lineHeights[size], size);
    assert.ok(
      !sizeClasses(size).some((name) => /(^|:)(font|tracking)-/.test(name)),
      size,
    );
  }
  // A sub-heading is heavier and tighter, and its lines stand closer, so the large size takes
  // only its size and names the rest.
  const heading = styleOf("sub-heading");
  assert.notEqual(heading?.weightValue, 500);
  assert.notEqual(heading?.letterSpacingEm, 0);
  const large = sizeClasses("large");
  assert.ok(large.includes(medium?.utility ?? ""));
  assert.ok(large.includes("tracking-normal"));
  const [, steps = ""] =
    /^text-sub-heading\/(\d+)$/.exec(
      large.find((name) => name.startsWith("text-sub-heading")) ?? "",
    ) ?? [];
  assert.equal(Number(steps) * measures.unit, measures.lineHeights.large);
  // The lines of the large size are those of running text: taller than a sub-heading's, and
  // between the line of the body and the line of a lead.
  assert.ok(measures.lineHeights.large > (heading?.lineHeightPixels ?? 0));
  assert.ok(
    measures.lineHeights.large > (styleOf("body")?.lineHeightPixels ?? 0),
  );
  assert.ok(
    measures.lineHeights.large < (styleOf("lead")?.lineHeightPixels ?? 0),
  );
});

test("the input has the focus outline of the button, named at all times", () => {
  for (const name of [
    "outline-focus",
    "focus-visible:outline-(length:--line-strong)",
    "focus-visible:outline-offset-3",
  ]) {
    assert.ok(base.includes(name), name);
  }
});

test("the input names a line for each status, and the line at rest is the line of a field", () => {
  for (const name of [
    "aria-invalid:border-error-ink",
    "data-invalid:border-error-ink",
    "in-data-[status=warning]:border-warning-ink",
    "in-data-[status=success]:border-success-ink",
    `border-${measures.lineRole}`,
  ]) {
    assert.ok(base.includes(name), name);
  }
  // The purple of the frame is the frame's alone: a field never takes it.
  assert.doesNotMatch(source, /frame-ink"|frame-ink\)/);
});

test("a disabled input is at half opacity and takes no pointer events", () => {
  for (const name of [
    "disabled:pointer-events-none",
    "disabled:opacity-50",
    "data-disabled:pointer-events-none",
    "data-disabled:opacity-50",
  ]) {
    assert.ok(base.includes(name), name);
  }
});

// The line at rest is Slate at full strength, the same shade in both themes, so it is quiet
// beside the purple of the frame and is still found.
test("the line at rest reaches three to one against the ground, in both themes", () => {
  const shades = new Set<string>();
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const line = resolveColor(document, `role.${measures.lineRole}`).hex;
    shades.add(line);
    const ratio = contrastRatio(line, ground);
    assert.ok(ratio >= measures.lineContrast, `${theme}: ${ratio.toFixed(2)}`);
    // It is a color of its own, never the purple of the frame.
    assert.notEqual(line, resolveColor(document, "role.frame-ink").hex, theme);
  }
  assert.equal(shades.size, 1);
});

test("the motion and the line are the measures, read from the classes", () => {
  assert.ok(base.includes(`duration-${measures.motion}`));
  assert.ok(base.includes("border"));
  assert.equal(measures.line, 1, "a class `border` draws one pixel");
});
