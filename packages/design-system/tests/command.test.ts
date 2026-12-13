import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { Autocomplete } from "@base-ui/react/autocomplete";

import { layout } from "../generated/layout.ts";
import { contrastRatio } from "../source/color-math.ts";
import { measuresForCommand as measures } from "../source/components/command-measures.ts";
import { listClasses } from "../source/components/list-classes.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { writeOutShared } from "./source-classes.ts";

// The classes of the command, read from its source: a test can't draw the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};
// The part as it is written, and with the classes it takes by name written out.
const written = read("command.tsx");
const source = writeOutShared(written);
const menu = writeOutShared(read("menu.tsx"));
const dialogSource = read("dialog-classes.ts");

// The classes of a named constant of a source.
const classesOf = function classesOf(text: string, name: string) {
  const [, classes = ""] =
    new RegExp(`const ${name} =\\s*(?:\`|")([^"\`]+)(?:\`|")`).exec(text) ?? [];
  return classes.split(/\s+/).filter((token) => token.length > 0);
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The pixels a class of the unit of space draws, such as 48 for `h-12`.
const pixelsOf = function pixelsOf(classes: readonly string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

// The classes of the first `className="..."` of a part.
const classNameOf = function classNameOf(name: string) {
  const [, classes = ""] = /className="([^"]+)"/.exec(partSource(name)) ?? [];
  return classes.split(" ");
};

// The classes of the first quoted string inside the `classNames(` call of a part.
const classesInCall = function classesInCall(name: string) {
  const [, classes = ""] =
    /classNames\(\s*"([^"]+)"/.exec(partSource(name)) ?? [];
  return classes.split(" ");
};

const row = classesOf(source, "row");

test("the command exports the nine parts of its brief, and their types", () => {
  const names = [
    "Command",
    "DialogForCommand",
    "InputForCommand",
    "ListForCommand",
    "GroupForCommand",
    "ItemForCommand",
    "EmptyForCommand",
    "SeparatorForCommand",
    "ShortcutForCommand",
  ];
  for (const name of names) {
    assert.match(
      source,
      new RegExp(`export const ${name} = function ${name}\\(`),
    );
    // Every name ends in a long letter, so its props take the "For" form.
    assert.match(source, new RegExp(`^export type PropsFor${name}\\b`, "m"));
    assert.match(partSource(name), new RegExp(`\\bPropsFor${name}\\b`));
  }
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
  for (const type of [
    "ActionForCommand",
    "ActionGroupForCommand",
    "ActionsForCommand",
  ]) {
    assert.match(source, new RegExp(`^export type ${type} =`, "m"));
  }
});

test("the command stands on Base UI's autocomplete, inline, and on our Dialog", () => {
  assert.match(
    source,
    /import \{ Autocomplete as AutocompletePrimitive \} from "@base-ui\/react\/autocomplete"/,
  );
  assert.doesNotMatch(source, /cmdk|@radix-ui|lucide/);
  const root = partSource("Command");
  assert.match(root, /<AutocompletePrimitive\.Root\b/);
  assert.match(root, /\binline\b/);
  // Bound to the open state of its dialog, so each opening starts fresh, and open on its own.
  assert.match(root, /open=\{dialog\?\.isOpen \?\? true\}/);
  assert.match(root, /dialog\?\.close\(\)/);
  assert.match(partSource("DialogForCommand"), /<DialogContent\b/);
});

test("the search reads the label and the keywords with Base UI's own filter, and keeps the order", () => {
  const root = partSource("Command");
  assert.match(root, /AutocompletePrimitive\.useFilter\(\)/);
  assert.match(root, /collator\.contains\(action\.label, query/);
  assert.match(root, /action\.keywords/);
  assert.doesNotMatch(source, /filteredItems|\.sort\(|toSorted|score/);
  // Base UI's filter finds the words anywhere, whatever their case or their accents.
  const filter = Autocomplete.useFilter();
  assert.ok(filter.contains("Studio website", "WEBSITE", String));
  assert.ok(filter.contains("Café menu", "cafe", String));
  assert.ok(!filter.contains("Clinic booking", "invoice", String));
});

test("the command takes no key from the window and reads no browser global", () => {
  // The comments are cut away first, so a sentence about the window is no breach.
  const code = source.replaceAll(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(code, /addEventListener|\bwindow\b|\bdocument\b/);
  assert.doesNotMatch(code, /useEffect/);
});

test("the measures hold the input: its height, its room, its gap, its mark and its line", () => {
  const input = classNameOf("InputForCommand");
  assert.equal(pixelsOf(input, "h"), measures.input.height);
  assert.equal(pixelsOf(input, "px"), measures.input.padding);
  assert.equal(pixelsOf(input, "gap"), measures.input.gap);
  assert.ok(input.includes("border-b"));
  assert.ok(input.includes("border-line"));
  assert.match(
    partSource("InputForCommand"),
    new RegExp(`<IconSearch className="size-${measures.icon / measures.unit} `),
  );
  // The words of the input are never under 16 pixels, and it has no frame of its own.
  const field = classesInCall("InputForCommand");
  assert.ok(field.includes("text-body"));
  assert.ok(!field.some((name) => /^border|^rounded/.test(name)));
});

test("the measures hold the list: the tallest it stands, and its room", () => {
  const list = classesInCall("ListForCommand");
  assert.equal(pixelsOf(list, "max-h"), measures.list.height);
  assert.equal(pixelsOf(list, "p"), measures.list.padding);
  assert.equal(measures.list.padding, menuMeasures.panel.padding);
  assert.ok(list.includes("overflow-y-auto"));
  assert.ok(list.includes("data-empty:p-0"));
  // The list is a listbox, and its label names it for a screen reader.
  assert.match(partSource("ListForCommand"), /aria-label=\{label\}/);
});

test("a row is the row of the Menu, with the Menu's Electric Blue field under the pointer or the keyboard", () => {
  assert.equal(pixelsOf(row, "h"), measures.row.height);
  assert.equal(pixelsOf(row, "px"), measures.row.padding);
  assert.equal(pixelsOf(row, "gap"), measures.row.gap);
  // The row of a list, its ink, and the solid field, picked by name.
  assert.match(
    written,
    /const row = `\$\{listClasses\.row\} \$\{listClasses\.rowInk\} \$\{listClasses\.rowSolid\}`;/,
  );
  // Every class of the Menu's ordinary row but its group name, its field included. Where the
  // Menu keeps the colors of the ordinary row apart from its base, they count too.
  const menuRow = [
    ...classesOf(menu, "rowBase"),
    ...classesOf(menu, "rowDefault"),
  ].filter((name) => name !== "group/menu-item");
  assert.deepEqual(row.toSorted(), menuRow.toSorted());
  assert.ok(row.includes("data-highlighted:bg-electric-blue-fill"));
  assert.ok(!row.some((name) => /bg-ink\//.test(name)));
  assert.ok(!row.some((name) => name.startsWith("pointer-coarse")));
  assert.match(partSource("ItemForCommand"), /classNames\(row, className\)/);
});

test("the label of a group and the separator are the Menu's", () => {
  // The label and the separator are the label and the separator of a list, as in the Menu.
  assert.match(written, /className=\{listClasses\.label\}/);
  assert.match(written, /classNames\(listClasses\.separator, className\)/);
  const label = listClasses.label.split(" ");
  assert.equal(pixelsOf(label, "h"), measures.label.height);
  assert.ok(menu.includes(`"${listClasses.label}"`));
  assert.match(
    partSource("SeparatorForCommand"),
    /-mx-1 my-\[4\.5px\] h-\(--line-hairline\) bg-line/,
  );
  assert.match(menu, /-mx-1 my-\[4\.5px\] h-\(--line-hairline\) bg-line/);
});

test("the shortcut is drawn as the Menu's, and only shown", () => {
  assert.match(
    partSource("ShortcutForCommand"),
    /<MenuShortcut\s+data-slot="command-shortcut"/,
  );
  assert.match(
    partSource("ItemForCommand"),
    /aria-keyshortcuts=\{action\.shortcutNamed\}/,
  );
});

test("the mark of a row stands in the Menu's column of 16 pixels, in the muted ink, unheard", () => {
  assert.match(source, /^\s+icon\?: ComponentType<IconProps>;$/m);
  // The column is the column of a list, which the Menu takes too, at the size of the measures.
  assert.match(written, /className=\{listClasses\.columnMark\}/);
  const column = listClasses.columnMark.split(" ");
  assert.ok(column.includes(`size-${measures.icon / measures.unit}`));
  assert.ok(column.includes("shrink-0"));
  // The row draws every mark in it at 16 pixels, in the muted ink.
  assert.ok(
    row.includes(
      `[&_svg:not([class*='size-'])]:size-${measures.icon / measures.unit}`,
    ),
  );
  assert.ok(row.includes("[&_svg]:text-muted-ink"));
  // The mark comes first, before the label and the keys, and a screen reader never hears it.
  const item = partSource("ItemForCommand");
  const mark = item.indexOf('data-slot="command-item-mark"');
  assert.ok(mark !== -1);
  assert.ok(mark < item.indexOf("{action.label}"));
  assert.ok(
    item.indexOf("{action.label}") < item.indexOf("<ShortcutForCommand>"),
  );
  assert.match(
    item,
    /data-slot="command-item-mark"\s+aria-hidden="true"\s+className=\{listClasses\.columnMark\}/,
  );
});

test("a disabled action is half as strong, and its row runs nothing", () => {
  assert.ok(row.includes("data-disabled:opacity-50"));
  assert.ok(row.includes("data-disabled:pointer-events-none"));
  const item = partSource("ItemForCommand");
  assert.match(item, /disabled=\{action\.isDisabled\}/);
  assert.match(
    item,
    /if \(action\.isDisabled !== true\) \{\s*action\.run\(\);/,
  );
});

test("the words for nothing found stay in the page, in the middle of the room under the search", () => {
  const empty = classesInCall("EmptyForCommand");
  assert.match(
    partSource("EmptyForCommand"),
    /<AutocompletePrimitive\.Empty\b/,
  );
  assert.equal(pixelsOf(empty, "py"), measures.empty);
  assert.ok(empty.includes("empty:p-0"));
  // The words stand in the middle of the room under the search, both ways: the sentence fills
  // the room the rows leave, and its lines are centered in it.
  for (const name of [
    "flex",
    "flex-1",
    "items-center",
    "justify-center",
    "text-center",
  ]) {
    assert.ok(empty.includes(name), name);
  }
  // The room under the search is the command's own column, which the sentence grows into.
  assert.ok(classesOf(source, "standing").includes("flex-col"));
  assert.ok(classesOf(source, "inDialog").includes("flex-col"));
  assert.ok(
    !empty.some((name) => /^hidden$|^sr-only$|empty:hidden/.test(name)),
  );
});

test("the dialog stands one third down, at most 544 pixels wide, with no padding and no close button", () => {
  const dialog = partSource("DialogForCommand");
  const classes = classesInCall("DialogForCommand");
  assert.ok(classes.includes("top-1/3"));
  assert.ok(classes.includes("bottom-auto"));
  assert.equal(pixelsOf(classes, "max-w"), measures.dialog.width);
  assert.ok(classes.includes("p-0"));
  assert.ok(classes.includes("gap-0"));
  assert.match(dialog, /hasCloseButton=\{false\}/);
  // The name and the words under it stand inside the popup, unseen.
  assert.match(
    dialog,
    /<DialogTitle className="sr-only">\{title\}<\/DialogTitle>/,
  );
  assert.match(
    dialog,
    /<DialogDescription className="sr-only">\{description\}<\/DialogDescription>/,
  );
  assert.ok(dialog.indexOf("<DialogTitle") > dialog.indexOf("<DialogContent"));
});

test("the dialog moves as the Dialog moves, and stands still with reduced motion", () => {
  const [, text = ""] = /\bmotion:\s*"([^"]+)"/.exec(dialogSource) ?? [];
  const motion = text.split(" ");
  assert.ok(motion.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(
    motion.includes(
      `data-starting-style:translate-y-${measures.rise / measures.unit}`,
    ),
  );
  assert.ok(motion.includes("motion-reduce:transition-none"));
  // The command itself has no motion of its own.
  assert.doesNotMatch(source, /transition|duration-|animate-/);
});

test("the command standing in a page draws the focus outline around itself", () => {
  const standing = classesOf(source, "standing");
  assert.ok(standing.includes("outline-focus"));
  assert.ok(
    standing.includes("has-focus-visible:outline-(length:--line-strong)"),
  );
  assert.ok(standing.includes("border-strong-line"));
  assert.ok(standing.includes("rounded-control"));
});

const floor = 4.5;
const floorForMarks = 3;

// The words of a row, the label of a group, the shortcut and the words for nothing found stand
// on the ground, and the words, the mark and the keys of the highlighted row take the letters of
// its Electric Blue field.
test("the words read at AA on the ground and on the field of the highlighted row, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const ink = resolveColor(document, "role.ink").hex;
    const muted = resolveColor(document, "role.muted-ink").hex;
    const words = contrastRatio(ink, ground);
    const quiet = contrastRatio(muted, ground);
    assert.ok(words >= floor, `${theme} ink on ground: ${words.toFixed(2)}`);
    assert.ok(quiet >= floor, `${theme} muted on ground: ${quiet.toFixed(2)}`);
    const fill = resolveColor(document, "role.electric-blue-fill").hex;
    const letters = resolveColor(document, "role.electric-blue-fill-ink").hex;
    const highlighted = contrastRatio(letters, fill);
    assert.ok(
      highlighted >= floor,
      `${theme} letters on the field: ${highlighted.toFixed(2)}`,
    );
  }
});

test("the keys of the highlighted row take the letters of its field, as the Menu's do", () => {
  const shortcut = partSource("ShortcutForCommand");
  assert.match(shortcut, /<MenuShortcut/);
  assert.match(shortcut, /"in-data-highlighted:text-electric-blue-fill-ink"/);
  assert.match(
    shortcut,
    /classNames\(\s*"in-data-highlighted:[^"]+",\s*className,\s*\)/,
  );
});

test("the search mark and the mark of a row read at three to one, at rest and highlighted, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const muted = resolveColor(document, "role.muted-ink").hex;
    const ratio = contrastRatio(muted, ground);
    assert.ok(ratio >= floorForMarks, `${theme}: ${ratio.toFixed(2)}`);
    // On the highlighted row the mark takes the letters of the Electric Blue field.
    const fill = resolveColor(document, "role.electric-blue-fill").hex;
    const letters = resolveColor(document, "role.electric-blue-fill-ink").hex;
    const onField = contrastRatio(letters, fill);
    assert.ok(onField >= floorForMarks, `${theme}: ${onField.toFixed(2)}`);
  }
});
