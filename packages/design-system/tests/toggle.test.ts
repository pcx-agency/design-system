import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  channelsFromHex,
  contrastRatio,
  hexFromChannels,
} from "../source/color-math.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the toggle and of its group, read from their source: a test can't run the
// components themselves.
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
const toggle = expand(read("toggle"));
const group = expand(read("toggle-group"));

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

const [toggleBase = ""] = basesOf(toggle);
const [groupBase = "", itemBase = ""] = basesOf(group);

test("every look of the toggle names the color of its own line, and the base names none", () => {
  assert.ok(
    toggleBase.split(" ").includes("border"),
    "the base sets the width",
  );
  assert.deepEqual(lineColorsOf(toggleBase), []);
  for (const look of ["ghost", "outline"]) {
    const classes = entry(toggle, look);
    assert.equal(lineColorsOf(classes).length, 1, `${look}: ${classes}`);
  }
});

test("every look of the toggle group names the color of its own line, and the base names none", () => {
  assert.deepEqual(lineColorsOf(groupBase), []);
  assert.deepEqual(lineColorsOf(itemBase), []);
  for (const look of ["pill", "outline"]) {
    const classes = entry(group, look);
    assert.equal(lineColorsOf(classes).length, 1, `${look}: ${classes}`);
  }
  const items = group.slice(group.indexOf("toggleGroupItemVariants"));
  for (const look of ["pill", "outline"]) {
    const classes = entry(items, look);
    assert.equal(lineColorsOf(classes).length, 1, `item ${look}: ${classes}`);
  }
});

test("no toggle and no group names the strong line for a line of its own", () => {
  assert.doesNotMatch(toggle, /strong-line/);
  assert.doesNotMatch(group, /strong-line/);
});

test("a pressed toggle has the ring around its fill, as the button does", () => {
  for (const look of ["ghost", "outline"]) {
    assert.ok(
      entry(toggle, look).split(" ").includes("data-pressed:border-ring"),
      look,
    );
  }
  const items = group.slice(group.indexOf("toggleGroupItemVariants"));
  assert.ok(
    entry(items, "pill").split(" ").includes("data-pressed:border-ring"),
  );
});

// What the toggle and the items share with the button.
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

test("the toggle and both looks of a group item hold the focus outline, the disabled look and the touch target", () => {
  const buttonBase = basesOf(button)[0] ?? "";
  const items = group.slice(group.indexOf("toggleGroupItemVariants"));
  for (const [name, classes] of [
    ["toggle", toggleBase],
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
  assert.ok(toggleBase.split(" ").includes("pointer-coarse:after:min-w-11"));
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
  const items = [
    ["small", "h-6"],
    ["default", "h-8"],
    ["large", "h-10"],
  ];
  for (const [size, height] of items) {
    assert.match(
      group,
      new RegExp(`variant: "pill", size: "${size}", className: "${height}"`),
    );
  }
});

// The classes of the sizes of the first `cva` call, by name.
const sizesOf = function sizesOf(source: string) {
  const [, block = ""] = /size: \{([^}]+)\}/.exec(source) ?? [];
  const sizes = new Map<string, string>();
  for (const [, name = "", classes = ""] of block.matchAll(
    /"?([a-z-]+)"?:\s*"([^"]+)"/g,
  )) {
    sizes.set(name, classes);
  }
  return sizes;
};

test("the toggle has the sizes of the button", () => {
  const own = sizesOf(toggle);
  const buttonSizes = sizesOf(button);
  assert.equal(own.size, 6);
  for (const [name, classes] of own) {
    assert.equal(classes, buttonSizes.get(name), name);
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
  const items = group.slice(group.indexOf("toggleGroupItemVariants"));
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

// What each color of the toggle sets: the role behind each of its variables. A quiet ink or a
// line that is the ink thinned names the ink and its strength.
const [, colorBlock = ""] =
  /toggleColors = \{([^]+?)\} as const/.exec(toggle) ?? [];
const colorRoles = [
  ...colorBlock.matchAll(/^\s*"?([a-z-]+)"?:\s*\n?\s*[`"]([^`"]+)[`"]/gm),
].map(([, key = "", classes = ""]) => {
  const variable = function variable(name: string) {
    const [, value = ""] =
      new RegExp(`\\[--toggle-${name}:([^\\]]+)\\]`).exec(classes) ?? [];
    const [, role = ""] = /--role-([a-z-]+)/.exec(value) ?? [];
    const [, strength = "100"] = /_(\d+)%/.exec(value) ?? [];
    return { role, strength: Number(strength) / 100 };
  };
  return {
    key,
    fill: variable("fill"),
    lettersOnFill: variable("fill-ink"),
    ink: variable("ink"),
    quietInk: variable("quiet-ink"),
    line: variable("line"),
  };
});

test("the toggle has the seven colors of the button, each with its five values", () => {
  assert.deepEqual(
    colorRoles.map((color) => color.key),
    [
      "deep-tech-purple",
      "electric-blue",
      "digital-pink",
      "innovation-yellow",
      "ink",
      "dark-ink",
      "light-ink",
    ],
  );
  for (const color of colorRoles) {
    assert.ok(
      color.fill.role &&
        color.lettersOnFill.role &&
        color.ink.role &&
        color.quietInk.role &&
        color.line.role,
      color.key,
    );
  }
});

test("the line of every color is its own ink at 40 percent", () => {
  for (const color of colorRoles) {
    assert.equal(color.line.role, color.ink.role, color.key);
    assert.equal(color.line.strength, 0.4, color.key);
  }
});

test("the ink of each of the five colors on the ground is the role the button names", () => {
  const buttonRoles = new Map(
    [...button.matchAll(/\[--button-ink:var\(--role-([a-z-]+)\)\]/g)].map(
      (match, index) => [index, match[1]],
    ),
  );
  assert.equal(buttonRoles.size, 7);
  for (const [index, color] of colorRoles.entries()) {
    assert.equal(color.ink.role, buttonRoles.get(index), color.key);
  }
  for (const color of colorRoles.slice(0, 5)) {
    assert.equal(color.quietInk.role, "muted-ink", color.key);
  }
});

const floor = 4.5;

// The color of ink over a field, at a strength.
const mixOnto = function mixOnto(
  ink: string,
  field: string,
  strength: number,
): string {
  const top = channelsFromHex(ink);
  const under = channelsFromHex(field);
  const [red = 0, green = 0, blue = 0] = top.map(
    (value, index) => value * strength + (under[index] ?? 0) * (1 - strength),
  );
  return hexFromChannels([red, green, blue]);
};

// The strength of the wash under the pointer, read from the classes.
const [, hoverStrength = ""] =
  /hover:bg-\(color:--toggle-ink\)\/(\d+)/.exec(toggle) ?? [];
const wash = Number(hoverStrength) / 100;

// The two inks that stay the same in every theme stand on their own field, not on the ground.
const standingField: Record<string, string> = {
  "dark-ink": "light-ink",
  "light-ink": "dark-ink",
};

// The ratios of every color in every theme, on the field the page shows it on.
const measures = function* measures() {
  assert.ok(wash > 0, "the toggle names a wash");
  for (const theme of themes) {
    const document = themeDocument(theme);
    for (const color of colorRoles) {
      const field = resolveColor(
        document,
        `role.${standingField[color.key] ?? "ground"}`,
      ).hex;
      const ink = resolveColor(document, `role.${color.ink.role}`).hex;
      const quiet = resolveColor(document, `role.${color.quietInk.role}`).hex;
      const fill = resolveColor(document, `role.${color.fill.role}`).hex;
      const lettersOnFill = resolveColor(
        document,
        `role.${color.lettersOnFill.role}`,
      ).hex;
      const rest = mixOnto(quiet, field, color.quietInk.strength);
      yield {
        label: `${theme} ${color.key}`,
        quiet: contrastRatio(rest, field),
        wash: contrastRatio(ink, mixOnto(ink, field, wash)),
        pressed: contrastRatio(lettersOnFill, fill),
      };
    }
  }
};

test("the letters of every color reach AA at rest, on the wash and when pressed, in each theme, on the field the page shows", () => {
  let count = 0;
  for (const measure of measures()) {
    count += 1;
    for (const key of ["quiet", "wash", "pressed"] as const) {
      assert.ok(
        measure[key] >= floor,
        `${measure.label} ${key}: ${measure[key].toFixed(2)}`,
      );
    }
  }
  assert.equal(count, themes.length * 7);
});
