import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio } from "../source/color-math.ts";
import { buttonClasses } from "../source/components/button-classes.ts";
import { toggleGroupMeasures as measures } from "../source/components/toggle-group-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf } from "./source-classes.ts";

// The classes of the toggle group, read from its source and from the toggle's, whose constants
// it takes: a test can't run the components themselves.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}.tsx`, import.meta.url),
    "utf8",
  );
};

// A part and the classes it reads from a file of their own, which a server can call, as one
// source: the classes first, then the part.
const sourceOf = function sourceOf(name: string) {
  const classes = readFileSync(
    new URL(`../source/components/${name}-classes.ts`, import.meta.url),
    "utf8",
  );
  return `${classes}\n${read(name)}`;
};

// The strings the sources share as constants, by name, such as `toggleBase`.
const constants = new Map<string, string>();
for (const name of ["toggle", "toggle-group"]) {
  for (const [, key = "", , value = ""] of sourceOf(name).matchAll(
    /^(?:export )?const (\w+) =\s*(["`])((?:(?!\2)[^])*)\2;/gm,
  )) {
    constants.set(key, value);
  }
}
// The classes a source takes from the button by name, such as `buttonClasses.disabled`.
for (const [key, value] of Object.entries(buttonClasses)) {
  constants.set(`buttonClasses.${key}`, value);
}

// A source with every `${name}` replaced by the string of that constant, so a check sees the
// classes the component really takes.
const expand = function expand(source: string): string {
  const next = source.replace(
    /\$\{([\w.]+)\}/g,
    (whole, key: string) => constants.get(key) ?? whole,
  );
  return next === source ? source : expand(next);
};

const button = read("button");
const own = sourceOf("toggle-group");
const group = expand(own);

// A class that sets the color of a line, with the variants in front of it taken off.
const lineColor = /^border-(transparent|\(color:)/;

const lineColorsOf = function lineColorsOf(classes: string) {
  return classes
    .split(" ")
    .map((name) => name.replace(/^not-first:/, ""))
    .filter((name) => lineColor.test(name));
};

// The classes of one entry of a `cva` call, such as a look.
const entry = function entry(source: string, name: string) {
  const [, classes = ""] =
    new RegExp(`\\b${name}:\\s*(?:\\n\\s*)?[\`"]([^\`"]+)[\`"]`).exec(source) ??
    [];
  return classes;
};

// The first argument of each `cva` call, in order.
const basesOf = function basesOf(source: string) {
  return [...source.matchAll(/cva\(\s*[`"]([^`"]+)[`"]/g)].map(
    ([, base = ""]) => base,
  );
};

const [groupBase = "", itemBase = ""] = basesOf(group);

// The part of the source from the variants of the item on.
const items = group.slice(group.indexOf("toggleGroupItemVariants"));

test("every look of the toggle group names the color of its own line, and the base names none", () => {
  assert.deepEqual(lineColorsOf(groupBase), []);
  assert.deepEqual(lineColorsOf(itemBase), []);
  for (const look of ["pill", "outline"]) {
    const classes = entry(group, look);
    assert.equal(lineColorsOf(classes).length, 1, `${look}: ${classes}`);
  }
  for (const look of ["pill", "outline"]) {
    const classes = entry(items, look);
    assert.equal(lineColorsOf(classes).length, 1, `item ${look}: ${classes}`);
  }
});

test("no group names the strong line for a line of its own", () => {
  assert.doesNotMatch(group, /strong-line/);
});

// The owner's decision for the Button group: a pressed item of a joined group stays in place,
// because its nudge would break the joined line. A group with room between its items keeps it.
test("a pressed item of the joined look stays in place, and a pill item keeps the nudge", () => {
  const stay = "[&>*]:active:translate-y-0!";
  assert.ok(entry(group, "outline").split(" ").includes(stay));
  assert.ok(!entry(group, "pill").split(" ").includes(stay));
  assert.ok(!groupBase.split(" ").includes(stay));
  assert.ok(itemBase.split(" ").includes("active:translate-y-px"));
  // The same class as the Button group's.
  const buttonGroup = readFileSync(
    new URL("../source/components/button-group-classes.ts", import.meta.url),
    "utf8",
  );
  assert.ok(buttonGroup.includes(stay));
});

test("a pressed pill item has the ring around its fill, as the button does", () => {
  assert.ok(
    entry(items, "pill").split(" ").includes("data-pressed:border-ring"),
  );
});

// What the items share with the button, as the toggle does.
const shared = [
  // The focus outline: its line on focus, and its color at all times.
  "focus-visible:outline-(length:--line-strong)",
  "outline-focus",
  // The disabled look: half as strong, and no pointer.
  "data-disabled:pointer-events-none",
  "data-disabled:opacity-50",
  // The touch target: an unseen box, at least 44 pixels high.
  "pointer-coarse:after:absolute",
  "pointer-coarse:after:min-h-11",
  // The press nudge.
  "active:translate-y-px",
];

test("both looks of a group item hold the focus outline, the disabled look and the touch target", () => {
  const buttonBase = baseOf(button);
  for (const [name, classes] of [
    ["item", itemBase],
    ["pill item", `${itemBase} ${entry(items, "pill")}`],
    ["outline item", `${itemBase} ${entry(items, "outline")}`],
  ] as const) {
    const names = classes.split(" ");
    for (const required of shared) {
      assert.ok(names.includes(required), `${name}: ${required}`);
      assert.ok(
        buttonBase.split(" ").includes(required) ||
          required === "active:translate-y-px",
        `the button has ${required}`,
      );
    }
  }
  assert.ok(!itemBase.split(" ").includes("pointer-coarse:after:min-w-11"));
});

// The unit of space, in pixels.
const unit = 4;

// The fault this names: the group had three sizes that no example needed. It has one now, and
// no variant, compound variant or value of its context names a size.
test("the toggle group has one size, and nothing names a size", () => {
  assert.doesNotMatch(own, /\bsizes?\b(?!-)/);
  assert.doesNotMatch(own, /compoundVariants/);
  assert.doesNotMatch(own, /\b(small|large):/);
});

test("the measures hold the height of a row, of a pill item and of an item of a column", () => {
  assert.equal(unit, measures.unit);
  assert.equal(measures.height, 40);
  assert.ok(
    groupBase
      .split(" ")
      .includes(`data-[orientation=horizontal]:h-${measures.height / unit}`),
  );
  assert.ok(
    entry(items, "pill")
      .split(" ")
      .includes(`h-${measures.pill / unit}`),
  );
  assert.ok(
    entry(items, "outline")
      .split(" ")
      .includes(
        `group-data-[orientation=vertical]/toggle-group:h-${measures.height / unit}`,
      ),
  );
  // The line and the room inside take the rest, on each side.
  assert.equal(
    measures.height - measures.pill,
    2 * (measures.line + measures.room),
  );
  for (const height of [measures.height, measures.pill]) {
    assert.equal(height % unit, 0);
  }
});

test("the measures hold the corner of a pill group, half its height, from the spacing scale", () => {
  assert.ok(
    entry(group, "pill")
      .split(" ")
      .includes(`rounded-[--spacing(${measures.corner / unit})]`),
  );
  assert.equal(measures.corner * 2, measures.height);
  assert.doesNotMatch(entry(group, "pill"), /rounded-pill/);
});

test("every corner of an outline item that takes the container's radius takes its shape too", () => {
  const classes = entry(items, "outline").split(" ");
  const rounded = classes.filter((name) => name.includes("--radius-control"));
  assert.equal(rounded.length, 4);
  for (const name of rounded) {
    const prefix = name.slice(0, name.lastIndexOf(":") + 1);
    assert.ok(
      classes.includes(`${prefix}[corner-shape:squircle]`),
      `${name} has no shape`,
    );
  }
});

test("the measures hold the room inside a pill group, the gap between its items and the line", () => {
  const pill = entry(group, "pill").split(" ");
  assert.ok(pill.includes(`p-${measures.room / unit}`));
  assert.ok(pill.includes(`gap-${measures.gap / unit}`));
  assert.ok(groupBase.split(" ").includes("border"));
  assert.equal(measures.line, 1, "a class `border` draws one pixel");
});

test("the measures hold the room at the sides of an item, its text and its icon", () => {
  const classes = itemBase.split(" ");
  assert.ok(classes.includes(`px-${measures.padding / unit}`));
  assert.ok(classes.includes("text-small"));
  assert.ok(
    classes.includes(
      `[&_svg:not([class*='size-'])]:size-${measures.icon / unit}`,
    ),
  );
});

test("the measures hold the inset of the focus outline, the motion and the touch target", () => {
  assert.ok(
    entry(items, "outline")
      .split(" ")
      .includes(`focus-visible:outline-offset-focus-in-${measures.inset}`),
  );
  assert.ok(itemBase.split(" ").includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(
    itemBase
      .split(" ")
      .includes(`pointer-coarse:after:min-h-${measures.touch / unit}`),
  );
});

test("a pill item is a pill, by the token of the pill", () => {
  assert.ok(entry(items, "pill").split(" ").includes("rounded-pill"));
});

test("the measures count the exported parts and the looks", () => {
  assert.equal(
    (own.match(/^export const [A-Z]\w* = function/gm) ?? []).length,
    measures.parts,
  );
  const [, looks = ""] = /variant: \{([^}]+)\}/.exec(group) ?? [];
  assert.equal([...looks.matchAll(/^\s*(\w+):/gm)].length, measures.looks);
});

test("the group exports its look, and its items keep theirs", () => {
  assert.match(own, /^export const toggleGroupVariants = cva\(/m);
  assert.match(own, /^export const toggleGroupItemVariants = cva\(/m);
});

// The fault this names: the group named its look by default in its variants and again where it
// handed the look to its items, so the two could drift apart.
test("the look by default is written once, and the group and its items read it", () => {
  assert.match(own, /const defaultLook = \{ variant: "pill" \} as const;/);
  assert.doesNotMatch(own, /\?\? "/);
  assert.doesNotMatch(own, /defaultVariants: \{[^}]*variant: "pill"/);
  assert.doesNotMatch(own, /createContext<ToggleGroupLook>\(\{/);
  assert.match(own, /variant: variant \?\? defaultLook\.variant/);
  assert.match(own, /defaultVariants: defaultLook/);
  assert.match(own, /\.\.\.defaultLook/);
  assert.match(own, /createContext<ToggleGroupLook>\(defaultLook\)/);
});

// The fault this names: an outline item that was off had the muted letters of the pill look,
// and only its line showed the color. Its letters take the ink of the color now, as the
// outline button's do. A pill item keeps its quiet letters.
test("an outline item that is off takes the ink of its color, and a pill item the quiet ink", () => {
  const outline = entry(items, "outline").split(" ");
  const pill = entry(items, "pill").split(" ");
  assert.ok(outline.includes("text-(color:--toggle-ink)"));
  assert.ok(!outline.includes("text-(color:--toggle-quiet-ink)"));
  assert.ok(pill.includes("text-(color:--toggle-quiet-ink)"));
  assert.ok(pill.includes("hover:text-(color:--toggle-ink)"));
  // Pressed, both looks are the fill with the letters of the fill.
  for (const name of [
    "data-pressed:bg-(color:--toggle-fill)",
    "data-pressed:text-(color:--toggle-fill-ink)",
  ]) {
    assert.ok(itemBase.split(" ").includes(name), name);
  }
  assert.ok(!itemBase.split(" ").some((name) => /^text-\(color:/.test(name)));
});

// The group takes the colors of the toggle, so the inks the toggle test measures are its own.
// They are measured here again, for the letters of an outline item that is off.
test("the group takes the colors of the toggle", () => {
  assert.match(own, /^\s*color: toggleColors,$/m);
});

const floor = 4.5;

// The two inks that stay the same in every theme stand on their own field, not on the ground.
const standingField: Record<string, string> = {
  "dark-ink": "light-ink",
  "light-ink": "dark-ink",
};

test("the letters of an outline item that is off reach AA in every color, in each theme", () => {
  const toggleSource = sourceOf("toggle");
  const [, block = ""] =
    /toggleColors = \{([^]+?)\} as const/.exec(toggleSource) ?? [];
  const inks = [
    ...block.matchAll(
      /^\s*"?([a-z-]+)"?:\s*\n?\s*[`"][^`"]*\[--toggle-ink:var\(--role-([a-z-]+)\)\]/gm,
    ),
  ].map(([, key = "", role = ""]) => ({ key, role }));
  assert.equal(inks.length, 7);
  for (const theme of themes) {
    const document = themeDocument(theme);
    for (const { key, role } of inks) {
      const field = resolveColor(
        document,
        `role.${standingField[key] ?? "ground"}`,
      ).hex;
      const ink = resolveColor(document, `role.${role}`).hex;
      const ratio = contrastRatio(ink, field);
      assert.ok(ratio >= floor, `${theme} ${key}: ${ratio.toFixed(2)}`);
    }
  }
});
