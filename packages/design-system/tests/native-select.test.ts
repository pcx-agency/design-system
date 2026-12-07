import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { typography } from "../generated/typography.ts";
import { contrastRatio } from "../source/color-math.ts";
import { inputMeasures } from "../source/components/input-measures.ts";
import { nativeSelectMeasures as own } from "../source/components/native-select-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the native select, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/native-select.tsx", import.meta.url),
  "utf8",
);

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

const select = partSource("NativeSelect");
const inputSource = readFileSync(
  new URL("../source/components/input.tsx", import.meta.url),
  "utf8",
);

test("the native select exports its three parts", () => {
  for (const name of [
    "NativeSelect",
    "NativeSelectOption",
    "NativeSelectOptionGroup",
  ]) {
    assert.match(source, new RegExp(`export const ${name} =`), name);
  }
  assert.equal((source.match(/^export const /gm) ?? []).length, own.parts);
});

test("the select takes the look of a field with its size, and never retypes it", () => {
  assert.match(select, /inputVariants\(\{ size \}\)/);
  assert.match(source, /import \{ inputVariants \} from "\.\/input\.tsx"/);
  assert.doesNotMatch(source, /rounded-control border|--role-frame-ink/);
});

// The owner's rule of 2026-12-07: a select is pressed like a button, so it takes the weight of
// a button at every size, as the trigger of the Select does.
test("the letters of the native select have the weight of a button at every size", () => {
  const heavy = typography.weights.find((weight) => weight.key === "semi-bold");
  assert.equal(heavy?.value, 600);
  const base =
    source.match(/nativeSelectVariants = cva\(\s*"([^"]+)"/)?.[1] ?? "";
  // The weight is in the base, so no size can leave it out, and it stands after the classes
  // of the field, so it wins over the weight a large field names.
  assert.ok(base.split(" ").includes(heavy?.utility ?? ""));
  const selectSource = readFileSync(
    new URL("../source/components/select.tsx", import.meta.url),
    "utf8",
  );
  assert.ok(
    (selectSource.match(/triggerVariants = cva\(\s*"([^"]+)"/)?.[1] ?? "")
      .split(" ")
      .includes(heavy?.utility ?? ""),
  );
});

test("the wrapper is relative and full width, and the class from outside reaches the wrapper", () => {
  assert.match(
    select,
    /className=\{classNames\("group\/native-select relative w-full", className\)\}/,
  );
  // The select takes no class from outside, and fills its wrapper.
  assert.match(
    select,
    /className=\{classNames\(\s*inputVariants\(\{ size \}\),\s*nativeSelectVariants\(\{ size \}\),?\s*\)\}/,
  );
  assert.match(inputSource, /"w-full min-w-0 /);
});

test("the browser's own arrow is gone, and the room at the end is the chevron's", () => {
  const [, base = ""] =
    /nativeSelectVariants = cva\(\s*"([^"]+)"/.exec(source) ?? [];
  assert.ok(base.split(" ").includes("appearance-none"));
  assert.ok(base.split(" ").includes("cursor-pointer"));
  const [, block = ""] = /size: \{([^}]+)\}/.exec(source) ?? [];
  for (const [size, pixels] of Object.entries(own.padding.end)) {
    assert.match(block, new RegExp(`${size}: "pr-${pixels / own.unit}"`), size);
  }
});

test("the chevron is turned down, 16 pixels, in the muted ink, and takes no pointer", () => {
  assert.match(
    select,
    /pointer-events-none absolute inset-y-0 mr-px flex items-center text-muted-ink/,
  );
  assert.match(
    select,
    new RegExp(
      `<IconChevron className="size-${own.icon / own.unit} rotate-90" />`,
    ),
  );
  const [, ends = ""] = /chevronEnds = \{([^}]+)\}/.exec(source) ?? [];
  for (const [size, pixels] of Object.entries(own.chevronEnd)) {
    assert.match(
      ends,
      new RegExp(`${size}: "right-${pixels / own.unit}"`),
      size,
    );
  }
});

test("the heights and the line are the field's, which the input draws", () => {
  for (const [size, pixels] of Object.entries(own.padding.start)) {
    assert.match(
      inputSource,
      new RegExp(`${size}: "h-\\d+ px-${pixels / own.unit} `),
      size,
    );
  }
  for (const [size, pixels] of Object.entries(own.heights)) {
    assert.match(
      inputSource,
      new RegExp(`${size}: "h-${pixels / own.unit} `),
      size,
    );
  }
  assert.match(inputSource, new RegExp(`border border-${own.lineRole} `));
});

test("the select is the control of Base UI drawn as a select, so a Field labels it", () => {
  assert.match(
    select,
    /<InputPrimitive[\s\S]*render=\{<select \{\.\.\.props\} \/>\}/,
  );
});

test("the rows and the groups take the ground and the ink of the theme", () => {
  assert.match(partSource("NativeSelectOption"), /"bg-ground text-ink"/);
  assert.match(partSource("NativeSelectOptionGroup"), /"bg-ground text-ink"/);
});

test("the ink of a row reaches AAA on the ground in both themes, so the list reads", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const ink = resolveColor(document, "role.ink").hex;
    const ratio = contrastRatio(ink, ground);
    assert.ok(ratio >= 7, `${theme}: ${ratio.toFixed(2)}`);
  }
});

test("nothing in the native select types a color, a shadow or an icon library", () => {
  assert.doesNotMatch(source, /#[\da-fA-F]{3,8}\b/);
  assert.doesNotMatch(source, /\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\(/);
  assert.doesNotMatch(source, /\bshadow-|box-shadow|lucide/);
});

test("the chevron stands one unit of space nearer the edge than the letters start, and the letters stop short of it", () => {
  const [, block = ""] = /size: \{([^}]+)\}/.exec(source) ?? [];
  const [, ends = ""] = /chevronEnds = \{([^}]+)\}/.exec(source) ?? [];
  for (const [size, start] of Object.entries(inputMeasures.paddingX)) {
    const pixelsOf = (text: string, prefix: string) => {
      const [, step = ""] =
        new RegExp(`${size}: "${prefix}-(\\d+)"`).exec(text) ?? [];
      return Number(step) * inputMeasures.unit;
    };
    const end = pixelsOf(ends, "right");
    assert.equal(end, start - inputMeasures.unit, size);
    // The start room is measured inside the line of the select, and the chevron from the edge
    // of the wrapper, which has no line. So the chevron keeps the width of the line too.
    assert.match(source, /absolute inset-y-0 mr-px /);
    // The letters stop at least 8 pixels short of the chevron's box.
    assert.ok(
      pixelsOf(block, "pr") - end - own.icon >= 2 * inputMeasures.unit,
      size,
    );
  }
});

test("the motion is the measure, the field's: the select draws no duration of its own", () => {
  // The select sets no duration in its own classes, so the one it draws is the input's.
  assert.doesNotMatch(source, /\bduration-/);
  assert.match(select, /inputVariants\(\{ size \}\)/);
  assert.equal(own.motion, inputMeasures.motion);
  const [, inputBase = ""] = /cva\(\s*"([^"]+)"/.exec(inputSource) ?? [];
  assert.ok(inputBase.split(" ").includes(`duration-${own.motion}`));
});

test("every exported part has an exported type of its props", () => {
  for (const name of [
    "NativeSelect",
    "NativeSelectOption",
    "NativeSelectOptionGroup",
  ]) {
    assert.match(source, new RegExp(`export type ${name}Props\\b`), name);
    assert.match(source, new RegExp(`\\}: ${name}Props\\)`), name);
  }
});
