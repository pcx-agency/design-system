import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { typography } from "../generated/typography.ts";
import { contrastRatio } from "../source/color-math.ts";
import { buttonMeasures } from "../source/components/button-measures.ts";
import { inputMeasures as measures } from "../source/components/input-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf } from "./source-classes.ts";

// The classes of the input, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/input.tsx", import.meta.url),
  "utf8",
);

const baseText = baseOf(source);
const base = baseText.split(" ");

test("the measures hold the height and the room at the sides", () => {
  const height = base.find((name) => /^h-\d+$/.test(name));
  const room = base.find((name) => /^px-\d+$/.test(name));
  assert.equal(Number(height?.slice(2)) * measures.unit, measures.height);
  assert.equal(Number(room?.slice(3)) * measures.unit, measures.paddingX);
});

test("the height is the height of the default button", () => {
  assert.equal(measures.height, buttonMeasures.heights.default);
});

// The owner's word of 2026-12-08: the input has one size, and a project that needs a smaller or
// a larger one draws it on top of this one.
test("the input has no size", () => {
  // The `size` of HTML, a width in characters, stays out of the props.
  assert.match(source, /Omit<InputPrimitive\.Props, "className" \| "size">/);
  const code = source
    .replace(/^\s*\/\/.*$/gm, "")
    .replace('"className" | "size"', "");
  assert.doesNotMatch(code, /\bsize\b/);
  assert.doesNotMatch(code, /variants:|defaultVariants|VariantProps/);
  assert.doesNotMatch(code, /\b(?:small|large):/);
});

// On a touch screen the letters are never under 16 pixels: under that, a phone zooms the page.
test("the letters of the input are running text, never under 16 pixels", () => {
  const body = typography.styles.find((style) => style.key === "body");
  assert.ok(base.includes("text-body"));
  assert.ok((body?.size ?? 0) >= 16);
  assert.equal(body?.weightValue, 500);
  assert.equal(body?.letterSpacingEm, 0);
  assert.equal(body?.lineHeightPixels, measures.lineHeight);
  assert.ok(!base.some((name) => /(^|:)(font|tracking)-/.test(name)));
});

test("the input has the focus outline of the button, named at all times", () => {
  for (const name of [
    "outline-focus",
    "focus-visible:outline-(length:--line-strong)",
    "focus-visible:outline-offset-focus",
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
  assert.ok(base.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(base.includes("border"));
  assert.equal(measures.line, 1, "a class `border` draws one pixel");
});
