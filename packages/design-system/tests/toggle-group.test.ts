import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { toggleGroupMeasures as measures } from "../source/components/toggle-group-measures.ts";

// The classes of the toggle group, read from its source and from the toggle's, whose constants
// it takes: a test can't run the components themselves.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}.tsx`, import.meta.url),
    "utf8",
  );
};

// The strings the sources share as constants, by name, such as `toggleBase`.
const constants = new Map<string, string>();
for (const name of ["toggle", "toggle-group"]) {
  for (const [, key = "", , value = ""] of read(name).matchAll(
    /^(?:export )?const (\w+) =\s*(["`])((?:(?!\2)[^])*)\2;/gm,
  )) {
    constants.set(key, value);
  }
}

// A source with every `${name}` replaced by the string of that constant, so a check sees the
// classes the component really takes.
const expand = function expand(source: string): string {
  const next = source.replace(
    /\$\{(\w+)\}/g,
    (whole, key: string) => constants.get(key) ?? whole,
  );
  return next === source ? source : expand(next);
};

const button = read("button");
const own = read("toggle-group");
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
  const buttonBase = basesOf(button)[0] ?? "";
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

test("the three heights of the toggle group are multiples of the unit of space", () => {
  const heights = ["small", "default", "large"].map((size) => {
    const classes = entry(group, size);
    const [, number = ""] = /h-(\d+)\b/.exec(classes) ?? [];
    return Number(number) * unit;
  });
  assert.deepEqual(heights, [32, 40, 48]);
  for (const height of heights) {
    assert.equal(height % unit, 0);
  }
});

test("a pill item is 8 pixels shorter than its container", () => {
  const pills = [
    ["small", "h-6"],
    ["default", "h-8"],
    ["large", "h-10"],
  ];
  for (const [size, height] of pills) {
    assert.match(
      group,
      new RegExp(`variant: "pill", size: "${size}", className: "${height}"`),
    );
  }
});

test("each size of the pill group names its corner, half the height, from the spacing scale", () => {
  const corners = [
    ["small", 16],
    ["default", 20],
    ["large", 24],
  ] as const;
  for (const [size, radius] of corners) {
    const [, step = ""] =
      new RegExp(
        `variant: "pill", size: "${size}", className: "rounded-\\[--spacing\\((\\d+)\\)\\]"`,
      ).exec(group) ?? [];
    assert.equal(Number(step) * unit, radius, size);
  }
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

// The classes of one size of the items, from their block of sizes.
const itemSize = function itemSize(name: string): string[] {
  const block = items.slice(items.indexOf("size: {"));
  return entry(block, name).split(" ");
};

const sizes = ["small", "default", "large"] as const;

test("the measures hold the heights of a row, of a pill item and of an item of a column", () => {
  assert.equal(unit, measures.unit);
  for (const size of sizes) {
    assert.ok(
      entry(group, size)
        .split(" ")
        .includes(
          `data-[orientation=horizontal]:h-${measures.heights[size] / unit}`,
        ),
      `row ${size}`,
    );
    assert.match(
      group,
      new RegExp(
        `variant: "pill", size: "${size}", className: "h-${measures.pills[size] / unit}"`,
      ),
      `pill ${size}`,
    );
    assert.ok(
      group.includes(
        `group-data-[orientation=vertical]/toggle-group:h-${measures.heights[size] / unit}`,
      ),
      `column ${size}`,
    );
    // The line and the room inside take the rest, on each side.
    assert.equal(
      measures.heights[size] - measures.pills[size],
      2 * (measures.line + measures.room),
      size,
    );
  }
});

test("the measures hold the corner of a pill group, half its height", () => {
  for (const size of sizes) {
    assert.match(
      group,
      new RegExp(
        `variant: "pill", size: "${size}", className: "rounded-\\[--spacing\\(${measures.corners[size] / unit}\\)\\]"`,
      ),
      size,
    );
    assert.equal(measures.corners[size] * 2, measures.heights[size], size);
  }
});

test("the measures hold the room inside a pill group, the gap between its items and the line", () => {
  const pill = entry(group, "pill").split(" ");
  assert.ok(pill.includes(`p-${measures.room / unit}`));
  assert.ok(pill.includes(`gap-${measures.gap / unit}`));
  assert.ok(groupBase.split(" ").includes("border"));
  assert.equal(measures.line, 1, "a class `border` draws one pixel");
});

test("the measures hold the room at the sides of an item and its icon, at every size", () => {
  for (const size of sizes) {
    const classes = itemSize(size);
    assert.ok(classes.includes(`px-${measures.padding[size] / unit}`), size);
    assert.ok(
      classes.includes(
        `[&_svg:not([class*='size-'])]:size-${measures.icon[size] / unit}`,
      ),
      size,
    );
  }
});

test("the measures hold the inset of the focus outline, the motion and the touch target", () => {
  assert.ok(
    entry(items, "outline")
      .split(" ")
      .includes(`focus-visible:-outline-offset-${measures.inset}`),
  );
  assert.ok(itemBase.split(" ").includes(`duration-${measures.motion}`));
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
  assert.match(own, /^const toggleGroupItemVariants = cva\(/m);
});

// The fault this names: the group named its look by default in its variants and again where it
// handed the look to its items, so the two could drift apart.
test("the look by default is written once, and the group and its items read it", () => {
  assert.match(
    own,
    /const defaultLook = \{ variant: "pill", size: "default" \} as const;/,
  );
  assert.doesNotMatch(own, /\?\? "/);
  assert.doesNotMatch(own, /defaultVariants: \{[^}]*variant: "pill"/);
  assert.doesNotMatch(own, /createContext<ToggleGroupLook>\(\{/);
  assert.match(own, /variant: variant \?\? defaultLook\.variant/);
  assert.match(own, /size: size \?\? defaultLook\.size/);
  assert.match(own, /defaultVariants: defaultLook/);
  assert.match(own, /\.\.\.defaultLook/);
  assert.match(own, /createContext<ToggleGroupLook>\(defaultLook\)/);
});
