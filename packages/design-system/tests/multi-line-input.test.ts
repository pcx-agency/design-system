import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { inputMeasures } from "../source/components/input-measures.ts";
import { multiLineInputMeasures as measures } from "../source/components/multi-line-input-measures.ts";

const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}.tsx`, import.meta.url),
    "utf8",
  );
};

const input = read("input");
const source = read("multi-line-input");

const [, baseText = ""] = /cva\(\s*"([^"]+)"/.exec(source) ?? [];
const base = baseText.split(" ");

// The classes of one size of the multi-line input, and of the input.
const sizeClasses = function sizeClasses(code: string, key: string) {
  const [, classes = ""] =
    new RegExp(`\\b${key}:\\s*"([^"]+)"`).exec(
      code.slice(code.indexOf("size:")),
    ) ?? [];
  return classes.split(" ");
};

test("the multi-line input takes the look of the input, and never retypes it", () => {
  assert.match(source, /import \{ inputVariants \} from "\.\/input\.tsx"/);
  assert.match(source, /inputVariants\(\{ size \}\)/);
  assert.doesNotMatch(source, /border-\(color:/);
  assert.doesNotMatch(source, /focus-visible:/);
});

test("the multi-line input has no set height, and grows with its text", () => {
  assert.ok(base.includes("h-auto"));
  assert.ok(base.includes("field-sizing-content"));
  for (const key of ["small", "default", "large"]) {
    const names = sizeClasses(source, key);
    assert.equal(
      names.filter((name) => /^h-\d/.test(name)).length,
      0,
      `${key} sets a height`,
    );
    assert.ok(
      names.some((name) => name.startsWith("min-h-")),
      key,
    );
  }
});

test("a person can drag the multi-line input taller", () => {
  assert.ok(base.includes("resize-y"));
});

test("the measures hold the starting height and the room above the first line", () => {
  for (const key of ["small", "default", "large"] as const) {
    const names = sizeClasses(source, key);
    const least = names.find((name) => /^min-h-\d+$/.test(name));
    const padding = names.find((name) => /^py-[\d.]+$/.test(name));
    assert.equal(
      Number(least?.slice(6)) * measures.unit,
      measures.startingHeights[key],
      key,
    );
    assert.equal(
      Number(padding?.slice(3)) * measures.unit,
      measures.paddingY[key],
      key,
    );
  }
});

// The input centers its letters in its height. The line of its letters is the line height of
// its size, which a test of the input holds to the type tokens, and the multi-line input must start
// its first line within 2 pixels of where the input does: the line around it and the room above
// the first line.
test("the first line starts where the input's letters do", () => {
  for (const key of ["small", "default", "large"] as const) {
    const line = inputMeasures.lineHeights[key];
    const inputStart = (inputMeasures.heights[key] - line) / 2;
    const start = inputMeasures.line + measures.paddingY[key];
    assert.ok(
      Math.abs(start - inputStart) <= 2,
      `${key}: ${start} against ${inputStart}`,
    );
  }
});

test("the multi-line input names the text styles of the input's letters", () => {
  assert.match(input, /small: "h-8 px-3 text-small/);
  assert.match(input, /default: "h-10 px-4 text-body/);
  assert.match(input, /large: "h-12 px-5 text-sub-heading/);
});

test("the motion is the measure, the field's: the multi-line input draws no duration of its own", () => {
  // It sets no duration in its own classes, so the one it draws is the input's.
  assert.doesNotMatch(source, /\bduration-/);
  assert.match(source, /inputVariants\(\{ size \}\)/);
  const [, inputBase = ""] = /cva\(\s*"([^"]+)"/.exec(input) ?? [];
  assert.ok(inputBase.split(" ").includes(`duration-${measures.motion}`));
  assert.equal(measures.motion, inputMeasures.motion);
});
