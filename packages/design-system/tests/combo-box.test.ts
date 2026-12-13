import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { buttonMeasures } from "../source/components/button-measures.ts";
import { comboBoxMeasures as own } from "../source/components/combo-box-measures.ts";
import { iconMeasures } from "../source/components/icon-measures.ts";
import { inputMeasures } from "../source/components/input-measures.ts";
import { layerClasses } from "../source/components/layer.ts";
import { listClasses } from "../source/components/list-classes.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf, keyForShare, writeOutShared } from "./source-classes.ts";

// The classes of the combo box, read from its source: a test can't run the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};
// The part as it is written, and with the classes it takes by name written out.
const written = read("combo-box.tsx");
const source = writeOutShared(written);
const select = writeOutShared(read("select.tsx"));
const input = read("input.tsx");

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

// The words of a part's source, split on spaces and quotes, where its classes stand.
const wordsOf = function wordsOf(text: string) {
  return text.split(/[\s"`]+/);
};

// The pixels a class of the unit of space draws, such as 40 for `h-10`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * own.unit;
};

const pieces = [
  "ComboBox",
  "ComboBoxInput",
  "ComboBoxContent",
  "ComboBoxList",
  "ComboBoxItem",
  "ComboBoxGroup",
  "ComboBoxGroupLabel",
  "ComboBoxEmpty",
  "ComboBoxSeparator",
  "ComboBoxChips",
  "ComboBoxChip",
  "ComboBoxChipsInput",
];

test("the combo box exports its twelve pieces, on Base UI's combo box", () => {
  for (const name of pieces) {
    assert.match(source, new RegExp(`export const ${name} =`), name);
  }
  assert.equal((source.match(/^export const /gm) ?? []).length, own.parts);
  assert.equal(pieces.length, own.parts);
  assert.match(
    source,
    /import \{ Combobox as ComboboxPrimitive \} from "@base-ui\/react\/combobox";/,
  );
});

// A name whose last word ends in a long letter takes the "For" form, as
// `PropsForComboBoxGroupLabel`.
test("every exported part has an exported type of its props, named by the naming rule", () => {
  for (const name of pieces) {
    const type = /[dfhlkb]$/.test(name) ? `PropsFor${name}` : `${name}Props`;
    assert.match(source, new RegExp(`^export type ${type}\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\b${type}\\b`), name);
  }
});

// The combo box itself draws nothing: Base UI's root renders only a context, so it sets no
// slot, and the rule of the parts holds that.
test("every piece that draws an element sets its data-slot", () => {
  for (const name of pieces.filter((piece) => piece !== "ComboBox")) {
    assert.match(partSource(name), /data-slot="combo-box[\w-]*"/, name);
  }
  assert.doesNotMatch(partSource("ComboBox"), /data-slot=/);
});

test("a row is the row of the Select, with its Electric Blue field under the pointer or the keyboard", () => {
  // The row of a list, its ink, and the solid field, picked by name.
  assert.match(
    written,
    /const rowBase = `\$\{listClasses\.row\} \$\{listClasses\.rowInk\} \$\{listClasses\.rowSolid\}`;/,
  );
  const row = classesOf(source, "rowBase");
  assert.deepEqual(row.toSorted(), classesOf(select, "rowBase").toSorted());
  // The words and the check of the highlighted row take the letters of the field.
  assert.deepEqual(
    row.filter((name) => name.startsWith("data-highlighted:")).toSorted(),
    [
      "data-highlighted:[&_svg]:text-electric-blue-fill-ink",
      "data-highlighted:bg-electric-blue-fill",
      "data-highlighted:text-electric-blue-fill-ink",
    ],
  );
  assert.equal(pixelsOf(row, "h"), own.row.height);
  assert.equal(pixelsOf(row, "px"), own.row.padding);
  assert.ok(!row.some((name) => name.startsWith("pointer-coarse")));
});

test("a chosen row shows the check in the Select's column of 16 pixels, at the start", () => {
  // The column is the column of a list, which the Select takes too.
  assert.ok(
    listClasses.columnMark.split(" ").includes(`size-${own.icon / own.unit}`),
  );
  const item = written.slice(written.indexOf("export const ComboBoxItem ="));
  assert.match(item, /<span className=\{listClasses\.columnMark\}/);
  assert.match(
    item,
    /<ComboboxPrimitive\.ItemIndicator>\s*<IconCheck \/>\s*<\/ComboboxPrimitive\.ItemIndicator>/,
  );
  assert.ok(item.indexOf("columnMark") < item.indexOf("{children}"));
});

test("the panel is the panel of the Menu, as wide as the field, under it, and never taller than the room", () => {
  const panel = partSource("ComboBoxContent");
  assert.match(panel, /className=\{layerClasses\.positioner\}/);
  assert.match(panel, /layerClasses\.panel,\s*layerClasses\.motion,/);
  const classes = wordsOf(panel);
  for (const name of [
    "w-(--anchor-width)",
    "max-w-(--available-width)",
    "max-h-(--available-height)",
    "overflow-hidden",
  ]) {
    assert.ok(classes.includes(name), name);
  }
  assert.match(panel, new RegExp(`sideOffset = ${own.panel.offset},`));
  assert.match(panel, new RegExp(`collisionPadding=\\{${own.windowRoom}\\}`));
  assert.match(panel, /side = "bottom"/);
  assert.match(panel, /Portal container=\{container\}/);
  assert.equal(own.panel.offset, menuMeasures.panel.offset);
  assert.ok(
    layerClasses.panel.includes(`bg-ground/${own.panel.wash}`) &&
      layerClasses.panel.includes(`backdrop-blur-[${own.panel.blur}px]`),
  );
});

test("the list has the padding of the Menu's panel, so a separator reaches its edges", () => {
  const list = wordsOf(partSource("ComboBoxList"));
  assert.equal(pixelsOf(list, "p"), own.panel.padding);
  assert.ok(list.includes("overflow-y-auto"));
  assert.ok(list.includes("data-empty:p-0"));
  assert.match(
    partSource("ComboBoxSeparator"),
    /"-mx-1 my-\[4\.5px\] h-\(--line-hairline\) bg-line"/,
  );
});

test("the label of a group is the Menu's label", () => {
  const label = partSource("ComboBoxGroupLabel");
  assert.ok(label.includes(`h-${own.label.height / own.unit} `));
  assert.match(label, /px-3 text-muted-ink text-label uppercase/);
  assert.match(written, /classNames\(listClasses\.label, className\)/);
});

test("the words that say nothing was found stay in the page, and take room only when they speak", () => {
  const empty = partSource("ComboBoxEmpty");
  const words = wordsOf(empty);
  assert.ok(words.includes(`not-empty:h-${own.empty / own.unit}`));
  assert.equal(own.empty, own.row.height + 2 * own.panel.padding);
  assert.equal(pixelsOf(words, "px"), inputMeasures.paddingX);
  assert.doesNotMatch(empty, /\bhidden\b|aria-hidden|sr-only/);
  // The comment of the piece says it needs the items on the root.
  assert.match(source, /It needs `items`\s*\n?\s*\/\/ on the root/);
});

test("the field of one choice is the Input group, with the chevron by default and the clear button when asked", () => {
  const field = partSource("ComboBoxInput");
  assert.match(
    field,
    /<InputGroup \{\.\.\.groupProps\} disabled=\{state\.disabled\} \/>/,
  );
  assert.match(field, /render=\{<InputGroupInput \/>\}/);
  assert.match(field, /hasTrigger = true,/);
  assert.match(field, /hasClearButton = false,/);
  assert.match(field, /aria-label=\{clearLabel\}/);
  // The chevron is named too: the server draws it as the combo box until the input stands.
  assert.match(field, /aria-label=\{triggerLabel\}/);
  assert.match(
    field,
    /<IconChevron className="size-4 rotate-90 text-muted-ink" \/>/,
  );
  // The buttons inside are the quiet button of the ink.
  assert.equal((field.match(/variant="ghost"\s+color="ink"/g) ?? []).length, 2);
});

test("the field has one height, the Input's, and the part takes no size", () => {
  assert.equal(own.height, inputMeasures.height);
  assert.equal(own.height, buttonMeasures.heights.default);
  // The height is the Input's, which the group takes from the look of a field.
  assert.ok(wordsOf(input).includes(`h-${own.height / own.unit}`));
  assert.equal(own.padding, inputMeasures.paddingX);
  assert.ok(!("heights" in own));
  // No size prop, no size type, no data-size and no look per size.
  assert.doesNotMatch(
    source,
    /ComboBoxSize|sizeLooks|data-size|size\?:|look\./,
  );
  // The `size` of HTML stays out of the props of the input.
  assert.match(source, /"size"\s*>/);
  // The buttons inside take their own look from the Input group, never a size of ours.
  assert.doesNotMatch(source, /className=\{look/);
});

test("a chip is 24 pixels tall, with a quiet Slate hairline, the corner of a control and the small style", () => {
  const chip = partSource("ComboBoxChip");
  const words = wordsOf(chip);
  assert.equal(pixelsOf(words, "h"), own.chip.height);
  for (const name of [
    "rounded-control",
    "border",
    `border-${own.chip.lineRole}`,
    "text-small",
    "max-w-full",
    "truncate",
  ]) {
    assert.ok(words.includes(name), name);
  }
  assert.match(chip, /buttonClasses\.focus,/);
  const remove =
    /ChipRemove[\s\S]*?<\/ComboboxPrimitive\.ChipRemove>/.exec(chip)?.[0] ?? "";
  assert.equal(pixelsOf(wordsOf(remove), "size"), own.chip.remove);
  // The cross is in the ink, as the cross that clears the field, with the wash of the ink under
  // the pointer. Its mark is of the tight size of an icon, whose line the stylesheet fixes, so it
  // passes no line of its own, as the sort chevrons of the Table do.
  assert.equal(own.chip.mark, iconMeasures.sizes.tight);
  assert.match(
    remove,
    new RegExp(`<IconClose className="size-${own.chip.mark / own.unit}" />`),
  );
  const removeWords = wordsOf(remove);
  assert.ok(removeWords.includes("text-ink"));
  assert.ok(removeWords.includes(`hover:bg-ink/${keyForShare(own.chip.wash)}`));
  assert.ok(!removeWords.some((name) => name.includes("muted")));
  for (const name of ["touch", "focus", "disabled"]) {
    assert.match(remove, new RegExp(`buttonClasses\\.${name}`), name);
  }
});

test("the button of a chip is named Remove with the words of the chip", () => {
  const chip = partSource("ComboBoxChip");
  assert.match(chip, /`Remove \$\{children\}`/);
  assert.match(chip, /aria-label=\{name\}/);
});

test("the field of several choices grows with its chips, on the unit of space", () => {
  const look = classesOf(source, "chipsLook");
  for (const name of [
    "flex-wrap",
    "h-auto",
    `min-h-${inputMeasures.height / own.unit}`,
  ]) {
    assert.ok(look.includes(name), name);
  }
  assert.equal(pixelsOf(look, "gap"), own.chip.gap);
  // The room inside the line, beside and above the chips, is on the unit of space, and one line
  // of chips fits a field as tall as an input.
  assert.equal(pixelsOf(look, "px"), own.chip.side);
  assert.equal(pixelsOf(look, "py"), own.chip.above);
  assert.equal(own.chip.side % own.unit, 0);
  assert.equal(own.chip.above % own.unit, 0);
  assert.ok(
    own.chip.height + 2 * (own.chip.above + inputMeasures.line) <=
      inputMeasures.height,
  );
  assert.doesNotMatch(
    look.join(" "),
    /overflow-x|overflow-auto|whitespace-nowrap/,
  );
  assert.match(
    partSource("ComboBoxChips"),
    /inputVariants\(\), chipsLook, className/,
  );
  const chipsInput = wordsOf(partSource("ComboBoxChipsInput"));
  assert.equal(pixelsOf(chipsInput, "min-w"), own.inputMinimum);
  // Its letters start where an input's start: the room and the line of the field, then its own.
  assert.equal(
    pixelsOf(look, "px") + inputMeasures.line + pixelsOf(chipsInput, "ps"),
    inputMeasures.paddingX + inputMeasures.line,
  );
});

test("the field of several choices reads an error from aria-invalid and data-invalid alike", () => {
  const look = classesOf(source, "chipsLook");
  assert.ok(
    look.includes(
      "has-[[data-slot=combo-box-chips-input][aria-invalid=true]]:border-error-ink",
    ),
  );
  assert.ok(
    look.includes(
      "has-[[data-slot=combo-box-chips-input][data-invalid]]:border-error-ink",
    ),
  );
  // The look of a field draws the error of the field itself, and the disabled look.
  assert.match(input, /\baria-invalid:border-error-ink\b/);
  assert.match(input, /\bdata-invalid:border-error-ink\b/);
  for (const name of [
    "data-disabled:pointer-events-none",
    "data-disabled:opacity-50",
  ]) {
    assert.ok(baseOf(input).split(" ").includes(name), name);
  }
});

test("the focus outline goes around the field of several choices while its input has the keyboard", () => {
  const look = classesOf(source, "chipsLook");
  assert.ok(
    look.includes(
      "has-[[data-slot=combo-box-chips-input]:focus-visible]:outline-(length:--line-strong)",
    ),
  );
  assert.ok(baseOf(input).split(" ").includes("outline-focus"));
  assert.ok(wordsOf(partSource("ComboBoxChipsInput")).includes("outline-none"));
});

test("the panel moves as every panel does, and stands still with reduced motion", () => {
  const motion = layerClasses.motion.split(" ");
  assert.ok(motion.includes(layout.durations.motion.utility));
  assert.equal(own.motion, layout.durations.motion.milliseconds);
  assert.ok(motion.includes("motion-reduce:transition-none"));
  assert.ok(
    motion
      .filter((name) => name.startsWith("transition-"))
      .every((name) => name === "transition-[opacity,translate]"),
  );
  // The button of a chip changes color only, and not with reduced motion.
  const remove = partSource("ComboBoxChip");
  assert.match(
    remove,
    /transition-colors duration-motion [^"]*motion-reduce:transition-none/,
  );
  assert.equal(own.motion, menuMeasures.motion);
});

test("nothing in the combo box types a color, a shadow or an icon library", () => {
  assert.doesNotMatch(source, /#[\da-fA-F]{3,8}\b/);
  assert.doesNotMatch(source, /\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\(/);
  assert.doesNotMatch(source, /\bshadow-|box-shadow|lucide|\bring-/);
  assert.doesNotMatch(source, /animate-|zoom-in|fade-in|slide-in/);
  assert.doesNotMatch(source, /data-\[state=|data-open:/);
});

const floor = 4.5;
const lineFloor = 3;

test("the letters and the check of the row under the pointer reach AA on its Electric Blue field in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const fill = resolveColor(document, "role.electric-blue-fill").hex;
    const letters = resolveColor(document, "role.electric-blue-fill-ink").hex;
    const ratio = contrastRatio(letters, fill);
    assert.ok(ratio >= floor, `${theme}: ${ratio.toFixed(2)}`);
  }
});

test("the placeholder, a group label and the words of nothing found reach AA on the ground, and the marks on the wash", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const ink = resolveColor(document, "role.ink").hex;
    const muted = resolveColor(document, "role.muted-ink").hex;
    const ratio = contrastRatio(muted, ground);
    assert.ok(ratio >= floor, `${theme}: ${ratio.toFixed(2)}`);
    // The chevron stays in the muted ink, and the cross of a chip is in the ink, on the wash of
    // a button under the pointer.
    const wash = mixOnto(ink, ground, own.chip.wash / 100);
    const chevron = contrastRatio(muted, wash);
    assert.ok(chevron >= lineFloor, `${theme} chevron: ${chevron.toFixed(2)}`);
    const cross = contrastRatio(ink, wash);
    assert.ok(cross >= floor, `${theme} cross: ${cross.toFixed(2)}`);
  }
});

test("the line of the field and of a chip, and each status, are three to one against the ground in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    for (const role of [own.lineRole, own.chip.lineRole]) {
      const line = resolveColor(document, `role.${role}`).hex;
      const ratio = contrastRatio(line, ground);
      assert.ok(ratio >= lineFloor, `${theme} ${role}: ${ratio.toFixed(2)}`);
    }
    for (const status of ["error", "warning", "success"]) {
      const ink = resolveColor(document, `role.${status}-ink`).hex;
      const ratio = contrastRatio(ink, ground);
      assert.ok(ratio >= lineFloor, `${theme} ${status}: ${ratio.toFixed(2)}`);
    }
  }
});

test("no selector of ShadCN or of Radix comes over", () => {
  assert.doesNotMatch(source, /data-chips|group-data-empty\/combobox|cn\(/);
  assert.doesNotMatch(source, /useComboboxAnchor|showClear|showTrigger/);
});
