import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { typography } from "../generated/typography.ts";
import { contrastRatio } from "../source/color-math.ts";
import { inputMeasures } from "../source/components/input-measures.ts";
import { layerClasses } from "../source/components/layer.ts";
import { listClasses } from "../source/components/list-classes.ts";
import { menuMeasures as measures } from "../source/components/menu-measures.ts";
import { selectMeasures as own } from "../source/components/select-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf, writeOutShared } from "./source-classes.ts";

// The classes of the select, read from its source: a test can't run the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};
const source = writeOutShared(read("select.tsx"));
const menu = writeOutShared(read("menu.tsx"));
const input = read("input.tsx");
const button = read("button.tsx");

// The classes of a named constant in a source.
const classesOf = function classesOf(text: string, name: string) {
  const [, classes = ""] =
    new RegExp(`const ${name} =\\s*(?:\`|")([^"\`]+)(?:\`|")`).exec(text) ?? [];
  return classes.split(" ");
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The pixels a class of the unit of space draws, such as 40 for `h-10`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const row = classesOf(source, "rowBase");
// The row of the Menu is its layout and the colors of its default look.
const menuRow = [
  ...classesOf(menu, "rowBase"),
  ...classesOf(menu, "rowDefault"),
];
// The panel, with the classes it takes from the layers by name written out.
const layersWrittenOut = function layersWrittenOut(text: string) {
  return text.replaceAll(
    /layerClasses\.(\w+)/g,
    (name, key: string) =>
      `"${(layerClasses as Record<string, string>)[key] ?? name}"`,
  );
};
const panel = layersWrittenOut(partSource("SelectContent"));
const trigger = partSource("SelectTrigger");

test("the select exports the parts the Field and the pages name", () => {
  for (const name of [
    "Select",
    "SelectTrigger",
    "SelectValue",
    "SelectContent",
    "SelectGroup",
    "SelectGroupLabel",
    "SelectLabel",
    "SelectItem",
    "SelectSeparator",
  ]) {
    assert.match(source, new RegExp(`export const ${name} =`), name);
  }
  assert.equal((source.match(/^export const /gm) ?? []).length, own.parts);
});

test("no name of the select has a letter that ends high before a capital", () => {
  assert.doesNotMatch(source, /\bSelectScroll[A-Z]/);
  assert.doesNotMatch(source, /\b\w*[dfhlkb][A-Z]\w*\b(?=\s*=\s*function)/);
});

test("the trigger takes the look of a field, and never retypes it", () => {
  assert.match(trigger, /inputVariants\(\)/);
  assert.match(source, /import \{ inputVariants \} from "\.\/input\.tsx"/);
  // None of the classes of the field is typed again.
  assert.doesNotMatch(trigger, /rounded-control|--role-frame-ink/);
  assert.match(input, /aria-invalid:border-error-ink/);
  assert.match(input, /in-data-\[status=warning\]:border-warning-ink/);
  assert.match(input, /in-data-\[status=success\]:border-success-ink/);
});

// The owner's rule of 2026-12-07: a select is pressed like a button, so it takes the weight of
// a button. The fault this names: the value was lighter than the rows of its own list.
test("the letters of the select have the weight of a button", () => {
  const heavy = typography.weights.find((weight) => weight.key === "semi-bold");
  assert.equal(heavy?.value, 600);
  const utility = heavy?.utility ?? "";
  // The weight stands after the classes of the field, so it wins over a weight from the field.
  assert.ok(
    (source.match(/triggerOwn =\s*"([^"]+)"/)?.[1] ?? "")
      .split(" ")
      .includes(utility),
  );
  assert.match(source, /inputVariants\(\), triggerOwn, className/);
  assert.ok(button.split(/[\s"]/).includes(utility));
});

test("the rows of the list have the weight of the value", () => {
  const heavy = typography.weights.find((weight) => weight.key === "semi-bold");
  assert.match(
    source,
    new RegExp(`rowBase = "[^"]*\\b${heavy?.utility ?? ""}\\b`),
  );
});

test("the trigger turns its line to the error ink for data-invalid, which Base UI sets, and for aria-invalid", () => {
  assert.match(input, /\bdata-invalid:border-error-ink\b/);
  assert.match(input, /\baria-invalid:border-error-ink\b/);
  // The look of the field draws the error once, so the trigger doesn't retype it.
  assert.doesNotMatch(source, /invalid:border-error-ink/);
});

test("the trigger is a button: the pointer cursor, the touch target, and the placeholder in the muted ink", () => {
  const classes = source.match(/triggerOwn =\s*"([^"]+)"/)?.[1] ?? "";
  const names = classes.split(" ");
  for (const required of [
    "cursor-pointer",
    "relative",
    "pointer-coarse:after:absolute",
    "pointer-coarse:after:min-h-11",
    "data-placeholder:text-muted-ink",
  ]) {
    assert.ok(names.includes(required), required);
  }
});

test("the chevron is turned down, 16 pixels, in the muted ink", () => {
  assert.match(trigger, /className="flex shrink-0 text-muted-ink"/);
  assert.match(trigger, /<IconChevron className="size-4 rotate-90" \/>/);
});

test("the end padding of the trigger leaves the chevron one unit of space nearer the edge than the letters start", () => {
  const classes = source.match(/triggerOwn =\s*"([^"]+)"/)?.[1] ?? "";
  assert.equal(
    pixelsOf(classes.split(" "), "pr"),
    inputMeasures.paddingX - inputMeasures.unit,
  );
});

// The owner's word of 2026-12-08: the trigger has one size, and a project that needs a smaller
// or a larger one draws it on top of this one.
test("the trigger has no size", () => {
  const code = trigger.replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(code, /\bsize\b(?!-)/);
  assert.doesNotMatch(source, /\bcva\(|VariantProps|\b(?:small|large):/);
});

test("the row of the select is the row of the Menu: height, padding, gap, corner, icon and letters", () => {
  assert.equal(pixelsOf(row, "h"), measures.row.height);
  assert.equal(pixelsOf(row, "px"), measures.row.padding);
  assert.equal(pixelsOf(row, "gap"), measures.row.gap);
  assert.ok(row.includes("rounded-control-in-1"));
  for (const name of [
    "text-small",
    "font-semi-bold",
    "text-ink",
    "[&_svg]:text-muted-ink",
    "data-disabled:pointer-events-none",
    "data-disabled:opacity-50",
    `[&_svg:not([class*='size-'])]:size-${measures.icon / measures.unit}`,
  ]) {
    assert.ok(row.includes(name), name);
    assert.ok(menuRow.includes(name), `the Menu has ${name}`);
  }
  assert.ok(!row.some((name) => name.startsWith("pointer-coarse")));
  assert.ok(!row.some((name) => name.includes("active:")));
  assert.deepEqual(
    classesOf(source, "rowHighlighted").toSorted(),
    classesOf(menu, "rowHighlighted").toSorted(),
  );
});

test("the panel of the select is the panel of the Menu: line, ground, blur, corner and room", () => {
  const classes = panel.split(/[\s"]+/);
  for (const name of [
    "rounded-control",
    "border",
    "border-strong-line",
    `bg-ground/${measures.panel.wash}`,
    `backdrop-blur-[${measures.panel.blur}px]`,
  ]) {
    assert.ok(classes.includes(name), name);
  }
  assert.match(panel, new RegExp(`sideOffset = ${measures.panel.offset},`));
  assert.match(
    panel,
    new RegExp(`collisionPadding=\\{${measures.windowRoom}\\}`),
  );
  assert.match(panel, /max-h-\(--available-height\)/);
});

test("the list of the panel has the padding of the Menu's panel, so a separator reaches its edges", () => {
  const [, list = ""] =
    /<SelectPrimitive\.List\s+className="([^"]+)"/.exec(panel) ?? [];
  assert.equal(pixelsOf(list.split(" "), "p"), measures.panel.padding);
  assert.ok(list.split(" ").includes("overflow-y-auto"));
  assert.match(source, /"-mx-1 my-\[4\.5px\] h-\(--line-hairline\) bg-line"/);
});

test("the panel opens under its trigger, never over it, and is at least as wide", () => {
  assert.match(panel, /alignItemWithTrigger=\{false\}/);
  // At least as wide as the trigger, and never narrower than the Menu's panel.
  const [, minimum = ""] =
    /min-w-\[max\(var\(--anchor-width\),--spacing\((\d+)\)\)\]/.exec(panel) ??
    [];
  assert.equal(Number(minimum) * measures.unit, measures.panel.minimumWidth);
  assert.equal(own.panel.minimumWidth, measures.panel.minimumWidth);
  assert.match(panel, /side = "bottom"/);
});

test("the content passes the side, the alignment, their offsets and the container to Base UI", () => {
  for (const name of ["align", "alignOffset", "side", "sideOffset"]) {
    assert.match(panel, new RegExp(`${name}=\\{${name}\\}`), name);
  }
  assert.match(panel, /Portal container=\{container\}/);
});

test("the panel passes on what it does where the window has no room", () => {
  assert.match(source, /"sideOffset" \| "collisionAvoidance"/);
  assert.ok(panel.includes("collisionAvoidance={collisionAvoidance}"));
});

test("the label of a group is the Menu's label", () => {
  const label = partSource("SelectGroupLabel");
  assert.ok(label.includes(`h-${measures.label.height / measures.unit} `));
  assert.equal(own.label.height, measures.label.height);
  assert.match(label, /px-3 text-muted-ink text-label uppercase/);
  assert.match(label, /SelectPrimitive\.GroupLabel/);
});

test("the label of the select is Base UI's own, a div, in the look of every label", () => {
  const label = partSource("SelectLabel");
  assert.match(label, /<SelectPrimitive\.Label\b/);
  assert.match(label, /classNames\(classesForLabel, className\)/);
  assert.match(source, /import \{ classesForLabel \} from "\.\/label\.tsx"/);
  assert.doesNotMatch(label, /<label/);
});

test("the measures of the select are the classes that draw them", () => {
  const triggerClasses = source.match(/triggerOwn =\s*"([^"]+)"/)?.[1] ?? "";
  assert.equal(pixelsOf(triggerClasses.split(" "), "pr"), own.padding.end);
  // The room at the start and the height are the field's: the input draws them.
  const inputBase = baseOf(input).split(" ");
  assert.equal(pixelsOf(inputBase, "px"), own.padding.start);
  assert.equal(pixelsOf(inputBase, "h"), own.height);
  assert.ok(
    triggerClasses.split(" ").includes(`gap-${own.triggerGap / own.unit}`),
  );
  assert.ok(
    triggerClasses
      .split(" ")
      .includes(`pointer-coarse:after:min-h-${own.touch / own.unit}`),
  );
  assert.match(
    trigger,
    new RegExp(
      `<IconChevron className="size-${own.icon / own.unit} rotate-90" />`,
    ),
  );
  assert.match(input, new RegExp(`border border-${own.lineRole} `));
  const arrow = classesOf(source, "arrowBase");
  assert.ok(arrow.includes(`h-${own.arrowHeight / own.unit}`));
  assert.equal(own.row.height, measures.row.height);
  assert.equal(own.row.padding, measures.row.padding);
  assert.deepEqual(own.label, measures.label);
  assert.deepEqual(own.panel, measures.panel);
  for (const key of ["windowRoom", "motion"] as const) {
    assert.equal(own[key], measures[key], key);
  }
});

test("a chosen row shows the check in a column of 16 pixels at the start", () => {
  const item = partSource("SelectItem");
  assert.ok(
    listClasses.columnMark
      .split(" ")
      .includes(`size-${measures.icon / measures.unit}`),
  );
  assert.match(item, /<span className=\{listClasses\.columnMark\}/);
  assert.match(item, /<SelectPrimitive\.ItemIndicator>\s*<IconCheck \/>/);
  assert.ok(item.indexOf("columnMark") < item.indexOf("ItemText"));
});

test("the motion is the Menu's, and the panel stands still with reduced motion", () => {
  const motion = layerClasses.motionAboveOrBelow.split(" ");
  assert.ok(panel.includes(`"${layerClasses.motionAboveOrBelow}"`));
  assert.deepEqual(
    motion.filter((name) => !name.includes("data-[side=")),
    layerClasses.motion
      .split(" ")
      .filter((name) => !name.includes("data-[side=")),
  );
  assert.ok(motion.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(motion.includes("motion-reduce:transition-none"));
});

test("the arrows of a long list are inside the panel and are not exported", () => {
  assert.match(panel, /<SelectArrowUp \/>/);
  assert.match(panel, /<SelectArrowDown \/>/);
  assert.doesNotMatch(source, /export const SelectArrow/);
});

test("nothing in the select types a color, a shadow or an icon library", () => {
  assert.doesNotMatch(source, /#[\da-fA-F]{3,8}\b/);
  assert.doesNotMatch(source, /\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\(/);
  assert.doesNotMatch(source, /\bshadow-|box-shadow|lucide/);
});

const floor = 4.5;
const lineFloor = 3;

test("the placeholder and the chevron, in the muted ink, reach AA on the ground in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const muted = resolveColor(document, "role.muted-ink").hex;
    const ratio = contrastRatio(muted, ground);
    assert.ok(ratio >= floor, `${theme}: ${ratio.toFixed(2)}`);
  }
});

test("the line of the trigger at rest, and in each status, is three to one against the ground in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const line = resolveColor(document, `role.${own.lineRole}`).hex;
    const rest = contrastRatio(line, ground);
    assert.ok(rest >= lineFloor, `${theme} rest: ${rest.toFixed(2)}`);
    for (const status of ["error", "warning", "success"]) {
      const ink = resolveColor(document, `role.${status}-ink`).hex;
      const ratio = contrastRatio(ink, ground);
      assert.ok(ratio >= lineFloor, `${theme} ${status}: ${ratio.toFixed(2)}`);
    }
  }
});

test("the letters of the row under the pointer reach AA on its Electric Blue field in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const fill = resolveColor(document, "role.electric-blue-fill").hex;
    const letters = resolveColor(document, "role.electric-blue-fill-ink").hex;
    const ratio = contrastRatio(letters, fill);
    assert.ok(ratio >= floor, `${theme}: ${ratio.toFixed(2)}`);
  }
});

test("the select carries the mark the Field reads: its label is not a native one", () => {
  assert.match(source, /^Select\.nativeLabel = false;$/m);
  assert.ok(
    source.indexOf("Select.nativeLabel = false;") >
      source.indexOf("export const Select ="),
  );
});

// A name whose last word ends in a long letter takes the "For" form, as `PropsForSelectLabel`.
test("every exported part has an exported type of its props, named by the naming rule", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.equal(parts.length, own.parts);
  for (const name of parts) {
    const type = /[dfhlkb]$/.test(name) ? `PropsFor${name}` : `${name}Props`;
    assert.match(source, new RegExp(`^export type ${type}\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\b${type}\\b`), name);
  }
});

test("a row of the select leaves out the group name a row of the Menu carries for its shortcut", () => {
  assert.ok(!row.includes("group/menu-item"));
  assert.ok(menuRow.includes("group/menu-item"));
});
