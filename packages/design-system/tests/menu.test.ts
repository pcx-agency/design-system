import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio } from "../source/color-math.ts";
import { layerClasses } from "../source/components/layer.ts";
import { listClasses } from "../source/components/list-classes.ts";
import { menuMeasures as measures } from "../source/components/menu-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { shareForKey, writeOutShared } from "./source-classes.ts";

// The classes of the menu, read from its source: a test can't run the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};
// The part as it is written, and with the classes it takes by name written out.
const written = read("menu.tsx");
const source = writeOutShared(written);
const icons = read("icons.tsx");

// The classes of a named constant in the source.
const classesOf = function classesOf(name: string) {
  const [, text = ""] =
    new RegExp(`const ${name} =\\s*(?:\`|")([^"\`]+)(?:\`|")`).exec(source) ??
    [];
  return text.split(" ");
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The pixels a class of the unit of space draws, such as 10 for `h-10`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the row`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const rowParts = [
  "MenuItem",
  "MenuItemLink",
  "MenuCheck",
  "MenuRadioItem",
  "MenuInnerTrigger",
];

// The panel, with the classes it takes from the layers by name written out.
const layersWrittenOut = function layersWrittenOut(text: string) {
  return text.replaceAll(
    /layerClasses\.(\w+)/g,
    (name, key: string) =>
      `"${(layerClasses as Record<string, string>)[key] ?? name}"`,
  );
};
const panel = layersWrittenOut(partSource("MenuContent"));
const row = classesOf("rowBase");

test("the measures hold the row: its height, padding, gap and icon", () => {
  assert.equal(pixelsOf(row, "h"), measures.row.height);
  assert.equal(pixelsOf(row, "px"), measures.row.padding);
  assert.equal(pixelsOf(row, "gap"), measures.row.gap);
  assert.ok(
    row.includes(
      `[&_svg:not([class*='size-'])]:size-${measures.icon / measures.unit}`,
    ),
  );
  assert.ok(row.includes("text-small"));
  assert.ok(row.includes("font-semi-bold"));
  // The colors are not in the layout: they are the look of the row, in the next tests.
  assert.ok(
    !row.some((name) => /^text-(?:ink|muted-ink|error-ink)$/.test(name)),
  );
});

test("the measures hold the panel: width, padding, offsets, blur and wash", () => {
  const classes = panel.split(/[\s"]+/);
  assert.equal(pixelsOf(classes, "min-w"), measures.panel.minimumWidth);
  assert.equal(pixelsOf(classes, "p"), measures.panel.padding);
  assert.match(panel, new RegExp(`sideOffset = ${measures.panel.offset},`));
  assert.match(
    panel,
    new RegExp(`collisionPadding=\\{${measures.windowRoom}\\}`),
  );
  assert.ok(classes.includes(`backdrop-blur-[${measures.panel.blur}px]`));
  assert.ok(classes.includes(`bg-ground/${measures.panel.wash}`));
  for (const name of ["rounded-control", "border", "border-strong-line"]) {
    assert.ok(classes.includes(name), name);
  }
});

test("the measures hold the corner of a row: the panel's radius less its padding", () => {
  // The padding is one unit of space, so the corner steps in by one.
  assert.equal(measures.panel.padding, measures.unit);
  assert.ok(row.includes("rounded-control-in-1"));
  assert.ok(!row.includes("rounded-control"));
});

test("the measures hold the label, the dot, the motion and the inner menu", () => {
  const label = partSource("MenuLabel");
  assert.ok(label.includes(`h-${measures.label.height / measures.unit} `));
  assert.ok(
    source.includes(
      `size-${measures.dot / measures.unit} rounded-full bg-current`,
    ),
  );
  assert.ok(
    layerClasses.motion.split(" ").includes(layout.durations.motion.utility),
  );
  assert.ok(panel.includes(`"${layerClasses.motion}"`));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  const innerMenu = partSource("MenuInnerContent");
  assert.match(
    innerMenu,
    new RegExp(`alignOffset = ${measures.innerMenuAlignOffset},`),
  );
  assert.match(
    innerMenu,
    new RegExp(`sideOffset = ${measures.innerMenuSideOffset},`),
  );
});

test("the measures count the exported parts", () => {
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
});

test("every row part takes the same row classes, and a row has no press nudge and grows to the touch height on a touch screen", () => {
  for (const name of rowParts) {
    assert.match(partSource(name), /\browLook\(/, name);
  }
  assert.ok(
    row.includes(`pointer-coarse:min-h-${measures.row.touch / measures.unit}`),
  );
  assert.ok(!row.some((name) => name.includes("active:")));
  assert.ok(row.includes("data-disabled:opacity-50"));
  assert.ok(row.includes("data-disabled:pointer-events-none"));
});

// The classes of a look of a row, with the highlighted look that stands in it written out.
const classesInLook = function classesInLook(
  name: string,
  highlighted: string,
) {
  return classesOf(name).flatMap((className) =>
    className === "${" + highlighted + "}"
      ? classesOf(highlighted)
      : [className],
  );
};
// The ordinary row takes its colors from the classes of a list, picked by name, so they read
// as those classes.
const defaultLook = [
  ...listClasses.rowInk.split(" "),
  ...listClasses.rowSolid.split(" "),
];
const deletingLook = classesInLook("rowDeleting", "rowDeletingHighlighted");

test("the default row names the Electric Blue field and its letters, for text, icon and shortcut", () => {
  assert.match(
    written,
    /const rowDefault = `\$\{listClasses\.rowInk\} \$\{listClasses\.rowSolid\}`;/,
  );
  const highlighted = listClasses.rowSolid.split(" ");
  assert.deepEqual(highlighted.toSorted(), [
    "data-highlighted:[&_svg]:text-electric-blue-fill-ink",
    "data-highlighted:bg-electric-blue-fill",
    "data-highlighted:text-electric-blue-fill-ink",
  ]);
  assert.ok(defaultLook.includes("text-ink"));
  assert.ok(defaultLook.includes("[&_svg]:text-muted-ink"));
  assert.match(
    partSource("MenuShortcut"),
    /group-data-highlighted\/menu-item:not-group-data-\[variant=deleting\]\/menu-item:text-electric-blue-fill-ink/,
  );
});

test("a default row names no role of an error", () => {
  assert.ok(defaultLook.length > 3);
  assert.ok(!defaultLook.some((name) => /error/.test(name)));
  assert.ok(!row.some((name) => /error/.test(name)));
});

test("a row that deletes names only roles of an error, at rest and under the pointer", () => {
  assert.deepEqual(deletingLook.toSorted(), [
    "[&_svg]:text-error-ink",
    "data-highlighted:[&_svg]:text-error-fill-ink",
    "data-highlighted:bg-error-fill",
    "data-highlighted:text-error-fill-ink",
    "text-error-ink",
  ]);
  assert.ok(!deletingLook.some((name) => /electric-blue|muted-ink/.test(name)));
  assert.ok(!deletingLook.includes("text-ink"));
});

test("a row carries one highlighted look, never two", () => {
  for (const look of [defaultLook, deletingLook]) {
    const fields = look.filter((name) =>
      name.startsWith("data-highlighted:bg-"),
    );
    assert.equal(fields.length, 1);
  }
  // The look is picked once, by the variant, and the base holds no highlighted class.
  assert.ok(!row.some((name) => name.includes("data-highlighted")));
  assert.match(
    source,
    /variant: \{ default: rowDefault, deleting: rowDeleting \}/,
  );
  assert.match(partSource("MenuItem"), /variant = "default"/);
  assert.match(partSource("MenuItem"), /data-variant=\{variant\}/);
  assert.match(partSource("MenuItem"), /rowLook\(\{ variant \}\)/);
});

test("the keys of a row that deletes are muted at rest and take the letters of the error fill under the pointer", () => {
  const shortcut = partSource("MenuShortcut");
  assert.match(shortcut, /font-mono text-code text-muted-ink/);
  assert.match(
    shortcut,
    /group-data-\[variant=deleting\]\/menu-item:group-data-highlighted\/menu-item:text-error-fill-ink/,
  );
});

test("a disabled row that deletes is half as strong, as every row is", () => {
  assert.ok(row.includes("data-disabled:opacity-50"));
  assert.ok(row.includes("data-disabled:pointer-events-none"));
});

// The words of a row that deletes stand on the ground of the panel, and on the field in the
// error fill under the pointer. The panel is the ground at 82 percent, so the ground is what
// the words are held against.
test("the error ink reads at AA on the ground, and the letters of the error fill read at AA on the fill, in both themes", () => {
  for (const name of themes) {
    const document = themeDocument(name);
    const ground = resolveColor(document, "role.ground").hex;
    const ink = resolveColor(document, "role.error-ink").hex;
    assert.ok(
      contrastRatio(ink, ground) >= 4.5,
      `${name}: error ink on ground`,
    );
    const letters = resolveColor(document, "role.error-fill-ink").hex;
    const fill = resolveColor(document, "role.error-fill").hex;
    assert.ok(
      contrastRatio(letters, fill) >= 4.5,
      `${name}: error fill ink on error fill`,
    );
  }
});

test("a link row closes the menu by default, and the shortcut is hidden from screen readers", () => {
  assert.match(partSource("MenuItemLink"), /closeOnClick = true/);
  assert.match(partSource("MenuShortcut"), /aria-hidden="true"/);
});

test("the choice rows keep a mark column, the label, the separator and the shortcut follow their tokens", () => {
  assert.ok(
    listClasses.columnMark
      .split(" ")
      .includes(`size-${measures.icon / measures.unit}`),
  );
  assert.equal(
    written.match(/className=\{listClasses\.columnMark\}/g)?.length,
    2,
  );
  assert.match(source, /<IconCheck \/>/);
  assert.match(source, /px-3 text-muted-ink text-label uppercase/);
  assert.match(source, /-mx-1 my-\[4\.5px\] h-\(--line-hairline\) bg-line/);
  assert.match(source, /font-mono text-code text-muted-ink/);
});

test("the inner menu trigger ends with a chevron and has the ink at 10 percent while open", () => {
  assert.match(source, /<IconChevron className="ml-auto" \/>/);
  assert.match(source, /data-popup-open:not-data-highlighted:bg-ink\/quiet/);
  assert.equal(shareForKey("quiet"), 10);
});

test("the panel stands still with reduced motion", () => {
  const motion = layerClasses.motion.split(" ");
  assert.ok(motion.includes("motion-reduce:transition-none"));
  assert.ok(motion.includes("data-starting-style:opacity-0"));
});

test("the panel takes a container, so a page can stand it inside one of its own elements", () => {
  assert.match(source, /Pick<MenuPrimitive\.Portal\.Props, "container">/);
  assert.ok(panel.includes("<MenuPrimitive.Portal container={container}>"));
});

test("the panel passes on what it does where the window has no room", () => {
  assert.match(source, /"sideOffset" \| "collisionAvoidance"/);
  assert.ok(panel.includes("collisionAvoidance={collisionAvoidance}"));
});

test("the menu keeps its parts, with the inner menu names built on Inner and no second portal", () => {
  for (const name of [
    "Menu",
    "MenuTrigger",
    "MenuContent",
    "MenuGroup",
    "MenuLabel",
    ...rowParts,
    "MenuRadioGroup",
    "MenuSeparator",
    "MenuShortcut",
    "MenuInner",
    "MenuInnerContent",
  ]) {
    assert.match(source, new RegExp(`export const ${name} =`), name);
  }
  assert.doesNotMatch(source, /export const MenuPortal/);
});

test("nothing in the menu types a color, a shadow or an icon library", () => {
  for (const text of [source, icons]) {
    assert.doesNotMatch(text, /#[\da-fA-F]{3,8}\b/);
    assert.doesNotMatch(text, /\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\(/);
    assert.doesNotMatch(text, /\bshadow-|\bring-1\b|box-shadow/);
  }
  // The menu takes its marks from the file of the marks, which alone imports Lucide.
  assert.doesNotMatch(source, /lucide|react-icons|heroicons|phosphor|tabler/);
  assert.doesNotMatch(icons, /react-icons|heroicons|phosphor|tabler/);
  assert.match(icons, /"stroke": "currentColor"/);
  assert.match(icons, /"aria-hidden": true/);
});

// A name whose last word ends in a long letter takes the "For" form, as `PropsForMenuLabel`.
test("every exported part has an exported type of its props, named by the naming rule", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.equal(parts.length, measures.parts);
  for (const name of parts) {
    const type = /[dfhlkb]$/.test(name) ? `PropsFor${name}` : `${name}Props`;
    assert.match(source, new RegExp(`^export type ${type}\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\b${type}\\b`), name);
  }
});
