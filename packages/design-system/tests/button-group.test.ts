import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { buttonGroupMeasures as measures } from "../source/components/button-group-measures.ts";
import { buttonMeasures } from "../source/components/button-measures.ts";
import { inputMeasures } from "../source/components/input-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf } from "./source-classes.ts";

// The classes of the button group, read from its source: a test can't run the components
// themselves.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}.tsx`, import.meta.url),
    "utf8",
  );
};

// The look of the group stands in a file of its own, with no "use client", so a server can call
// it. The checks read the two files as one source.
const groupSource = read("button-group");
const groupClasses = readFileSync(
  new URL("../source/components/button-group-classes.ts", import.meta.url),
  "utf8",
);
const source = `${groupClasses}\n${groupSource}`;

// The classes of a constant in the source, by name.
const constant = function constant(name: string) {
  const [, text = ""] =
    new RegExp(`const ${name} =\\s*"([^"]+)";`).exec(source) ?? [];
  assert.notEqual(text, "", name);
  return text.split(" ");
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const rest = source.slice(start + 1);
  const next = rest.search(/\n(?:export )?const /);
  return next === -1 ? rest : rest.slice(0, next);
};

// The roles behind each color of the separator: the fill it stands on, the letters it takes and
// its strength, read from the source.
const [, separatorBlock = ""] =
  /buttonGroupSeparatorVariants = cva\("", \{\s*variants: \{\s*color: \{([^}]+)\}/.exec(
    source,
  ) ?? [];
const separatorColors: Record<string, [string, string, number]> =
  Object.fromEntries(
    [
      ...separatorBlock.matchAll(
        /"?([a-z-]+)"?:\s*"bg-\(color:--role-([a-z-]+)\)\/(\d+)"/g,
      ),
    ].map(([, key = "", letters = "", strength = ""]) => [
      key,
      [
        // The fill is the color of the button, or the ink behind the letters.
        {
          "ink": "ink",
          "dark-ink": "dark-ink",
          "light-ink": "light-ink",
        }[key] ?? `${key}-fill`,
        letters,
        Number(strength) / 100,
      ],
    ]),
  );

const row = constant("rowJoined");
const column = constant("columnJoined");
const [, base = ""] =
  /buttonGroupVariants = cva\(\s*"([^"]+)"/.exec(source) ?? [];

// The joining rules, with the guard that leaves a group of groups alone taken off.
const guard = "not-has-[>[data-slot=button-group]]:";
// The first and the last item of the group count its own items only, which carry data-slot.
const first = "[&>[data-slot]:not(:nth-child(1_of_[data-slot]))]";
const last = "[&>[data-slot]:not(:nth-last-child(1_of_[data-slot]))]";
const beforeSeparator = (end: string) =>
  `[&>[data-slot]:is(:has(+_[data-slot=button-group-separator]),:has(+_:not([data-slot])+_[data-slot=button-group-separator]),:has(+_:not([data-slot])+_:not([data-slot])+_[data-slot=button-group-separator]))]:border-${end}-0`;

test("the group is a group, a row by default, and a column when asked", () => {
  const part = partSource("ButtonGroup");
  assert.match(part, /role="group"/);
  // The default is written once, and the variants, the separators and the part all read it.
  assert.match(source, /const defaultDirection = "horizontal";/);
  assert.match(source, /orientation: defaultDirection,/);
  assert.match(part, /orientation \?\? defaultDirection/);
  assert.equal((source.match(/"horizontal"/g) ?? []).length, 3);
  assert.ok(row.includes("flex-row"));
  assert.ok(column.includes("flex-col"));
  assert.match(source, /horizontal: rowJoined,\s*vertical: columnJoined/);
});

test("a row squares the sides between neighbors and keeps the outer corners", () => {
  assert.ok(row.includes(`${guard}${first}:rounded-l-none`));
  assert.ok(row.includes(`${guard}${last}:rounded-r-none`));
  assert.ok(!row.some((name) => /rounded-(t|b)-none/.test(name)));
  assert.ok(column.includes(`${guard}${first}:rounded-t-none`));
  assert.ok(column.includes(`${guard}${last}:rounded-b-none`));
  assert.ok(!column.some((name) => /rounded-(l|r)-none/.test(name)));
});

test("the line between neighbors is drawn once", () => {
  // The later item gives up its line on the joined side.
  assert.ok(row.includes(`${guard}${first}:border-l-0`));
  assert.ok(column.includes(`${guard}${first}:border-t-0`));
  // An item that has a separator after it gives up its line on that side too.
  assert.ok(row.includes(`${guard}${beforeSeparator("r")}`));
  assert.ok(column.includes(`${guard}${beforeSeparator("b")}`));
  // Nothing is moved over its neighbor to hide a line.
  assert.doesNotMatch(source, /(?:^|[\s"])-?m[lrtb]?-(?:px|-)/);
});

test("an item between two others is square on both joined sides, and an outer item on one", () => {
  // Each rule names the side it squares and the item it applies to, so the first item keeps its
  // start corners and the last item keeps its end corners.
  const squared = row.filter((name) => /rounded-[lr]-none$/.test(name));
  assert.equal(squared.length, 2);
  assert.ok(
    squared.every((name) =>
      /:not\(:nth-(last-)?child\(1_of_\[data-slot\]\)\)/.test(name),
    ),
  );
  assert.ok(row.filter((name) => /^[^[]*rounded-/.test(name)).length === 0);
  // The line is taken off, never covered: no item is pulled over its neighbor.
  assert.ok(!row.some((name) => /(^|:)-?m[lrtb]?-/.test(name)));
});

// The fault this names: when the menu of the last button opens, Base UI puts helper spans beside
// the trigger (focus guards, and one with aria-owns). A rule that counts every child then takes
// the trigger for a middle item and squares its outer corners, and a rule that looks for the
// item right before a separator misses one that has a helper in between. The helpers carry no
// data-slot, and every part of the design system does.
test("the joining counts only the items that carry data-slot, so the helpers of an open menu never count", () => {
  for (const name of [...row, ...column]) {
    assert.doesNotMatch(
      name,
      /:(?:first|last)-child|:nth-(?:last-)?child\(\d\)/,
      name,
    );
  }
  assert.ok(row.filter((name) => name.includes("of_[data-slot]")).length >= 3);
  // The separator rule steps over up to two helpers.
  const rules = [...row, ...column].filter((name) =>
    name.includes("button-group-separator"),
  );
  assert.equal(rules.length, 2);
  for (const name of rules) {
    assert.equal(name.split(":not([data-slot])+_").length - 1, 3, name);
  }
  assert.match(source, /helper elements beside its trigger/);
});

test("a button that is pressed stays in place inside the group", () => {
  assert.ok(base.includes("[&>*]:active:translate-y-0!"));
});

test("the item that has the focus stands above its neighbors", () => {
  assert.ok(base.includes("[&>*]:focus-visible:relative"));
  assert.ok(base.includes("[&>*]:focus-visible:z-10"));
});

// The fault this names: a field joined to a button or to a cell of words drew its focus outline
// around itself alone, in the middle of the joined shape.
test("a field that has the focus gives its outline to the whole group, and draws none of its own", () => {
  const focus = constant("outlineFromField");
  const field = ":is([data-slot=input],[data-slot=select-trigger])";
  // The field is a child of the group, so a group of groups never takes the outline of a group
  // inside it.
  const whenFocused = `has-[>${field}:focus-visible]`;
  assert.ok(focus.includes(`${whenFocused}:outline-(length:--line-strong)`));
  assert.ok(focus.includes(`${whenFocused}:outline-offset-focus`));
  // The outline follows the corner of a control, and its color is named at all times.
  assert.ok(focus.includes("rounded-control"));
  assert.ok(focus.includes("outline-focus"));
  // `outline-none` has no focus variant: it sets the style, so the outline of the field stays
  // hidden while the group draws its own.
  assert.ok(focus.includes(`[&>${field}]:outline-none`));
  assert.ok(!focus.some((name) => /focus-visible\]?:outline-none$/.test(name)));
  // The group takes the classes.
  assert.match(partSource("ButtonGroup"), /\n\s+outlineFromField,\n/);
});

test("a touch target keeps the width of its item in a row and the height in a column", () => {
  assert.ok(row.includes("[&>*]:pointer-coarse:after:min-w-0"));
  assert.ok(column.includes("[&>*]:pointer-coarse:after:min-h-0"));
  // The comment of the part says the trade in its own words.
  assert.match(source, /keeps its own width as its target in a\n\/\/ row/);
});

test("a group inside a group stands apart, and the groups are not joined to each other", () => {
  const gap = /has-\[>\[data-slot=button-group\]\]:gap-(\d+)/.exec(base)?.[1];
  assert.equal(Number(gap) * measures.unit, measures.gapBetweenGroups);
  for (const name of [...row, ...column].filter((item) =>
    item.includes("[&>[data-slot"),
  )) {
    assert.ok(name.startsWith(guard) || name.startsWith("[&>*]:pointer"), name);
  }
});

test("the group has no gap of its own, so joined items touch", () => {
  assert.ok(!base.split(" ").some((name) => /^gap-/.test(name)));
});

test("the separator is the Separator across the group, in the letters of the fill at 60 percent", () => {
  const part = partSource("ButtonGroupSeparator");
  assert.match(part, /<Separator\b/);
  assert.match(part, /direction === "horizontal" \? "vertical" : "horizontal"/);
  assert.match(part, /data-slot="button-group-separator"/);
  assert.match(part, /buttonGroupSeparatorVariants\(\{ color \}\)/);
  assert.equal(Object.keys(separatorColors).length, 7);
});

// A field has one size, the default one, so the cell takes it from the field and names only
// the small and the large size itself, on top of it.
test("the cell of words is built from inputVariants, so it has the line, the corner, the height and the padding of a field", () => {
  const part = partSource("ButtonGroupText");
  assert.match(
    part,
    /inputVariants\(\),\s*buttonGroupTextVariants\(\{ size \}\)/,
  );
  assert.ok(part.includes("text-muted-ink"));
  assert.doesNotMatch(part, /\b(?:border|rounded-control|px-\d|h-\d+)\b/);
  const inputBase = baseOf(read("input"));
  const [, sizes = ""] =
    /buttonGroupTextVariants = cva\("", \{\s*variants: \{\s*size: \{([^}]+)\}/.exec(
      source,
    ) ?? [];
  assert.match(sizes, /default: "",/);
  const heights = [
    /small: "h-(\d+) /.exec(sizes)?.[1],
    /(?:^|\s)h-(\d+)\s/.exec(` ${inputBase} `)?.[1],
    /large: "h-(\d+) /.exec(sizes)?.[1],
  ].map((steps) => Number(steps) * measures.unit);
  assert.deepEqual(heights, Object.values(measures.heights));
  // The heights are the button's, and a field has one of them, the default.
  assert.deepEqual(measures.heights, buttonMeasures.heights);
  assert.equal(measures.heights.default, inputMeasures.height);
});

test("the measures are the numbers the classes draw", () => {
  const strength = /bg-\(color:--role-[a-z-]+\)\/(\d+)"/.exec(source)?.[1];
  assert.equal(Number(strength), measures.separatorStrength);
  assert.equal(
    (source.match(/export const ButtonGroup\w*\s*=/g) ?? []).length,
    measures.parts,
  );
  assert.equal(
    (source.match(/^\s+(?:horizontal|vertical): /gm) ?? []).length,
    measures.directions,
  );
  const button = read("button");
  assert.ok(baseOf(button).includes("pointer-coarse:after:min-h-11"));
  assert.equal(11 * measures.unit, measures.touch);
  // The cell of words takes the motion of a field: the group sets no duration in its own
  // classes, so the one the cell draws is the input's.
  assert.doesNotMatch(source, /\bduration-/);
  assert.match(partSource("ButtonGroupText"), /inputVariants\(\)/);
  assert.equal(measures.motion, inputMeasures.motion);
  const inputBase = baseOf(read("input"));
  assert.ok(inputBase.split(" ").includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
});

test("the group exports its look, as every part does with its main variants", () => {
  assert.match(groupClasses, /^export const buttonGroupVariants = cva\(/m);
  assert.doesNotMatch(source, /^export const buttonGroupSeparatorVariants/m);
});

test("the look of the group stands in a file a server can call, and the part reads it there", () => {
  assert.doesNotMatch(groupClasses, /^"use client"/m);
  assert.doesNotMatch(groupSource, /^export const buttonGroupVariants/m);
  assert.match(groupSource, /\} from "\.\/button-group-classes\.ts";/);
});

test("the rest of the group follows the rules of the parts", () => {
  assert.doesNotMatch(source, /shadow|gradient|#[0-9a-f]{3,8}\b/i);
  assert.doesNotMatch(source, /\bcn\(/);
  assert.match(groupSource, /^"use client";/);
});

// The line of the cell is the line of a field, and its words are quiet. The separator is the
// ground between two fills, so it has to read against each color of fill.
test("the line and the words of the cell reach their floors in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`).hex;
    const ground = role("ground");
    const line = role(inputMeasures.lineRole);
    assert.ok(contrastRatio(line, ground) >= 3, `${theme} line`);
    assert.ok(
      contrastRatio(role("muted-ink"), ground) >= 4.5,
      `${theme} words`,
    );
  }
});

test("the line between two fills reads against each color of fill, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`).hex;
    for (const [color, [fill, letters, strength]] of Object.entries(
      separatorColors,
    )) {
      const line = mixOnto(role(letters), role(fill), strength);
      // A line between two fields needs the contrast of a graphic, which is three to one for a
      // lone one. Two fields that touch show a cut at two to one and more.
      assert.ok(
        contrastRatio(line, role(fill)) >= 2,
        `${theme} ${color}: ${contrastRatio(line, role(fill)).toFixed(2)}`,
      );
    }
  }
});
