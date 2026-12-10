import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { typography } from "../generated/typography.ts";
import { contrastRatio } from "../source/color-math.ts";
import { inputMeasures } from "../source/components/input-measures.ts";
import { nativeSelectMeasures as own } from "../source/components/native-select-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf } from "./source-classes.ts";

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

// The props that Base UI's control takes for itself and joins with those of a Field.
const propsForControl = [
  "id",
  "name",
  "value",
  "defaultValue",
  "disabled",
  "onValueChange",
  "ref",
];
const inputSource = readFileSync(
  new URL("../source/components/input.tsx", import.meta.url),
  "utf8",
);
const inputBase = baseOf(inputSource).split(" ");
const [, ownText = ""] =
  /const nativeSelectOwn =\s*"([^"]+)"/.exec(source) ?? [];
const nativeOwn = ownText.split(" ");
const [, chevronText = ""] = /const chevronEnd = "([^"]+)"/.exec(source) ?? [];

// The pixels a class of the unit of space draws, such as 40 for `pr-10`.
const pixelsOf = function pixelsOf(classes: readonly string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-\\d+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * own.unit;
};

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

test("the select takes the look of a field, and never retypes it", () => {
  assert.match(select, /inputVariants\(\)/);
  assert.match(source, /import \{ inputVariants \} from "\.\/input\.tsx"/);
  assert.doesNotMatch(source, /rounded-control border|--role-frame-ink/);
});

// The owner's rule of 2026-12-07: a select is pressed like a button, so it takes the weight of
// a button, as the trigger of the Select does.
test("the letters of the native select have the weight of a button", () => {
  const heavy = typography.weights.find((weight) => weight.key === "semi-bold");
  assert.equal(heavy?.value, 600);
  // The weight stands after the classes of the field, so it wins over a weight from the field.
  assert.ok(nativeOwn.includes(heavy?.utility ?? ""));
  const selectSource = readFileSync(
    new URL("../source/components/select.tsx", import.meta.url),
    "utf8",
  );
  assert.ok(
    (selectSource.match(/triggerOwn =\s*"([^"]+)"/)?.[1] ?? "")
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
    /className=\{classNames\(inputVariants\(\), nativeSelectOwn\)\}/,
  );
  assert.ok(inputBase.includes("w-full"));
  assert.ok(inputBase.includes("min-w-0"));
});

test("the browser's own arrow is gone, and the room at the end is the chevron's", () => {
  assert.ok(nativeOwn.includes("appearance-none"));
  assert.ok(nativeOwn.includes("cursor-pointer"));
  assert.equal(pixelsOf(nativeOwn, "pr"), own.padding.end);
});

// The owner's word of 2026-12-08: the native select has one size, and a project that needs a
// smaller or a larger one draws it on top of this one.
test("the native select has no size", () => {
  // The `size` of HTML, a width in characters, stays out of the props.
  assert.match(source, /ComponentProps<"select">,\s*"className" \| "size"/);
  const code = select.replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(code, /\bsize\b(?!-)/);
  assert.doesNotMatch(source, /\bcva\(|VariantProps|\b(?:small|large):/);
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
  assert.equal(pixelsOf([chevronText], "right"), own.chevronEnd);
});

test("the height, the room at the start and the line are the field's, which the input draws", () => {
  assert.equal(pixelsOf(inputBase, "px"), own.padding.start);
  assert.equal(pixelsOf(inputBase, "h"), own.height);
  assert.match(inputSource, new RegExp(`border border-${own.lineRole} `));
});

test("the select is the control of Base UI drawn as a select, so a Field labels it", () => {
  assert.match(
    select,
    /<InputPrimitive[\s\S]*render=\{<select \{\.\.\.props\} \/>\}/,
  );
});

// The props of the element of the render prop win over the control's. A caller's ID there would
// replace the ID that the label of a Field points to, so the label would reach nothing. The
// props that Base UI's control joins with the field's reach the control, and only the rest
// reach the element.
test("the ID, the name, the value, the state and the ref reach the control of Base UI", () => {
  const [, taken = ""] =
    /function NativeSelect\(\{([^}]*)\.\.\.props,?\s*\}/.exec(select) ?? [];
  const control = /<InputPrimitive([^>]*)render=/.exec(select)?.[1] ?? "";
  for (const property of propsForControl) {
    assert.match(taken, new RegExp(`\\b${property},`), property);
    assert.match(
      control,
      new RegExp(`\\b${property}=\\{${property}\\}`),
      property,
    );
  }
});

test("the rows and the groups take the ground and the ink of the theme", () => {
  assert.match(partSource("NativeSelectOption"), /"bg-ground text-ink"/);
  assert.match(partSource("NativeSelectOptionGroup"), /"bg-ground text-ink"/);
});

test("while the empty row is the chosen one, the select takes the muted ink, as a placeholder, and its rows keep theirs", () => {
  assert.ok(
    nativeOwn.includes("has-[option[value='']:checked]:text-muted-ink"),
  );
  assert.match(partSource("NativeSelectOption"), /"bg-ground text-ink"/);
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
  const end = pixelsOf([chevronText], "right");
  assert.equal(end, inputMeasures.paddingX - inputMeasures.unit);
  // The start room is measured inside the line of the select, and the chevron from the edge
  // of the wrapper, which has no line. So the chevron keeps the width of the line too.
  assert.match(source, /absolute inset-y-0 mr-px /);
  // The letters stop at least 8 pixels short of the chevron's box.
  assert.ok(
    pixelsOf(nativeOwn, "pr") - end - own.icon >= 2 * inputMeasures.unit,
  );
});

test("the motion is the measure, the field's: the select draws no duration of its own", () => {
  // The select sets no duration in its own classes, so the one it draws is the input's.
  assert.doesNotMatch(source, /\bduration-/);
  assert.match(select, /inputVariants\(\)/);
  assert.equal(own.motion, inputMeasures.motion);
  assert.ok(inputBase.includes(layout.durations.motion.utility));
  assert.equal(own.motion, layout.durations.motion.milliseconds);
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
