import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  aspectRatioMeasures as measures,
  ratioFrom,
} from "../source/components/aspect-ratio-measures.ts";

// The source of the part, read as text: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/aspect-ratio.tsx", import.meta.url),
  "utf8",
);

// The code of the part with its comments cut away, where its words say "height" on purpose.
const code = source
  .split("\n")
  .filter((line) => !line.trim().startsWith("//"))
  .join("\n");
const classes = code.split(/[\s"]+/);

test("the part exports one piece with its type, and the measures count it", () => {
  assert.match(source, /^export const AspectRatio = function AspectRatio/m);
  assert.match(source, /^export type AspectRatioProps\b/m);
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
  assert.match(source, /data-slot="aspect-ratio"/);
});

test("the ratio is set with the style of the element, through CSS aspect-ratio, and no script measures", () => {
  assert.match(code, /aspectRatio: ratioFrom\(ratio\)/);
  assert.doesNotMatch(
    code,
    /useEffect|useLayoutEffect|ResizeObserver|getBoundingClientRect|\bwindow\b|\bdocument\b/,
  );
  assert.doesNotMatch(source, /^"use client"/m);
  assert.doesNotMatch(code, /--ratio|aspect-\(/);
});

test("the box clips what is taller than itself and its child fills it", () => {
  assert.ok(classes.includes("overflow-hidden"));
  assert.ok(classes.includes("*:size-full"));
  assert.ok(classes.includes("w-full"));
  assert.ok(!classes.some((name) => /^(?:h|min-h|max-h)-/.test(name)));
});

test("the style of a caller stays, and the ratio wins over a ratio in it", () => {
  assert.match(code, /\{ \.\.\.style, aspectRatio:/);
});

test("a ratio that is no number above zero falls back to sixteen by nine", () => {
  const fallback = measures.ratio.width / measures.ratio.height;
  assert.equal(fallback, 16 / 9);
  for (const value of [
    0,
    -1,
    Number.NaN,
    Infinity,
    -Infinity,
    "4 / 3",
    null,
    undefined,
    {},
  ]) {
    assert.equal(ratioFrom(value), fallback, String(value));
  }
  assert.equal(ratioFrom(1), 1);
  assert.equal(ratioFrom(4 / 3), 4 / 3);
  assert.equal(ratioFrom(0.5), 0.5);
});

test("every ratio of the page is a pair of whole numbers above zero", () => {
  for (const [name, ratio] of Object.entries(measures.ratios)) {
    assert.ok(Number.isInteger(ratio.width) && ratio.width > 0, name);
    assert.ok(Number.isInteger(ratio.height) && ratio.height > 0, name);
  }
  assert.deepEqual(measures.ratios.wide, measures.ratio);
  assert.equal(measures.ratios.square.width, measures.ratios.square.height);
  assert.equal(measures.ratios.tall.width, measures.ratios.standard.height);
  assert.equal(measures.ratios.tall.height, measures.ratios.standard.width);
});

test("the part has no motion, no focus and no press, so it needs no outline and no touch target", () => {
  assert.doesNotMatch(code, /\btabIndex\b|transition|onClick|<button|<a\b/);
});

test("nothing in the part types a color, a shadow, an icon library or a size", () => {
  assert.doesNotMatch(source, /#[\da-fA-F]{3,8}\b/);
  assert.doesNotMatch(source, /\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\(/);
  assert.doesNotMatch(source, /\bshadow-|\bring-|box-shadow|gradient/);
  assert.doesNotMatch(source, /lucide|react-icons|heroicons|phosphor|tabler/);
  assert.doesNotMatch(code, /\bsize\b(?!-full)/);
});
