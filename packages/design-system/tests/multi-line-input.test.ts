import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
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

// The classes the multi-line input adds to those of the input.
const [, ownText = ""] =
  /const multiLineInputOwn =\s*"([^"]+)"/.exec(source) ?? [];
const own = ownText.split(" ");

test("the multi-line input takes the look of the input, and never retypes it", () => {
  assert.match(source, /import \{ inputVariants \} from "\.\/input\.tsx"/);
  assert.match(source, /inputVariants\(\)/);
  assert.doesNotMatch(source, /border-\(color:/);
  assert.doesNotMatch(source, /focus-visible:/);
});

test("the multi-line input has no set height, and grows with its text", () => {
  assert.ok(own.includes("h-auto"));
  assert.ok(own.includes("field-sizing-content"));
  assert.equal(own.filter((name) => /^h-\d/.test(name)).length, 0);
  assert.ok(own.some((name) => name.startsWith("min-h-")));
});

test("a person can drag the multi-line input taller", () => {
  assert.ok(own.includes("resize-y"));
});

test("the measures hold the starting height and the room above the first line", () => {
  const least = own.find((name) => /^min-h-\d+$/.test(name));
  const padding = own.find((name) => /^py-[\d.]+$/.test(name));
  assert.equal(
    Number(least?.slice(6)) * measures.unit,
    measures.startingHeight,
  );
  assert.equal(Number(padding?.slice(3)) * measures.unit, measures.paddingY);
});

test("the multi-line input has no size", () => {
  const code = source.replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(code, /\bsize\b/);
  assert.doesNotMatch(code, /cva\(/);
});

// The input centers its letters in its height. The line of its letters is the line height of
// its text style, which a test of the input holds to the type tokens, and the multi-line input
// must start its first line within 2 pixels of where the input does: the line around it and the
// room above the first line.
test("the first line starts where the input's letters do", () => {
  const line = inputMeasures.lineHeight;
  const inputStart = (inputMeasures.height - line) / 2;
  const start = inputMeasures.line + measures.paddingY;
  assert.ok(
    Math.abs(start - inputStart) <= 2,
    `${start} against ${inputStart}`,
  );
});

test("the multi-line input takes the text style of the input's letters", () => {
  const [, inputBase = ""] = /cva\(\s*"([^"]+)"/.exec(input) ?? [];
  assert.ok(inputBase.split(" ").includes("text-body"));
});

test("the motion is the measure, the field's: the multi-line input draws no duration of its own", () => {
  // It sets no duration in its own classes, so the one it draws is the input's.
  assert.doesNotMatch(source, /\bduration-/);
  assert.match(source, /inputVariants\(\)/);
  const [, inputBase = ""] = /cva\(\s*"([^"]+)"/.exec(input) ?? [];
  assert.ok(inputBase.split(" ").includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.equal(measures.motion, inputMeasures.motion);
});

// The props of the element of the render prop win over the control's. A caller's ID there would
// replace the ID that the label of a Field points to, so the label would reach nothing. The
// props that Base UI's control joins with the field's reach the control, and only the rest
// reach the element.
test("the ID, the name, the value, the state and the ref reach the control of Base UI", () => {
  const propsForControl = [
    "id",
    "name",
    "value",
    "defaultValue",
    "disabled",
    "onValueChange",
    "ref",
  ];
  const [, taken = ""] =
    /function MultiLineInput\(\{([^}]*)\.\.\.props,?\s*\}/.exec(source) ?? [];
  const control = /<InputPrimitive([^>]*)render=/.exec(source)?.[1] ?? "";
  assert.match(source, /render=\{<textarea \{\.\.\.props\} \/>\}/);
  for (const property of propsForControl) {
    assert.match(taken, new RegExp(`\\b${property},`), property);
    assert.match(
      control,
      new RegExp(`\\b${property}=\\{${property}\\}`),
      property,
    );
  }
});
