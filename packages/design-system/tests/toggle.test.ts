import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import {
  channelsFromHex,
  contrastRatio,
  hexFromChannels,
} from "../source/color-math.ts";
import { buttonClasses } from "../source/components/button-classes.ts";
import { toggleMeasures } from "../source/components/toggle-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf, shareForKey } from "./source-classes.ts";

// The classes of the toggle, read from its source: a test can't run the component itself. The
// group has its own file, toggle-group.test.ts.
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
for (const name of ["toggle"]) {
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
const toggle = expand(sourceOf("toggle"));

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

test("no toggle names the strong line for a line of its own", () => {
  assert.doesNotMatch(toggle, /strong-line/);
});

test("a pressed toggle has the ring around its fill, as the button does", () => {
  for (const look of ["ghost", "outline"]) {
    assert.ok(
      entry(toggle, look).split(" ").includes("data-pressed:border-ring"),
      look,
    );
  }
});

// The fault this names: an outline toggle that was off had the muted letters of the ghost look,
// and only its line showed the color. Its letters take the ink of the color now, as the
// outline button's do. The ghost look keeps its quiet letters.
test("an outline toggle that is off takes the ink of its color, and a ghost toggle the quiet ink", () => {
  const outline = entry(toggle, "outline").split(" ");
  const ghost = entry(toggle, "ghost").split(" ");
  const buttonOutline = entry(button, "outline").split(" ");
  assert.ok(buttonOutline.includes("text-(color:--button-ink)"));
  assert.ok(outline.includes("text-(color:--toggle-ink)"));
  assert.ok(!outline.includes("text-(color:--toggle-quiet-ink)"));
  assert.ok(ghost.includes("text-(color:--toggle-quiet-ink)"));
  assert.ok(ghost.includes("hover:text-(color:--toggle-ink)"));
  // Pressed, both looks are the fill with the letters of the fill.
  for (const look of [outline, ghost]) {
    assert.ok(look.includes("data-pressed:bg-(color:--toggle-fill)"));
    assert.ok(look.includes("data-pressed:text-(color:--toggle-fill-ink)"));
  }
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

test("the toggle holds the focus outline, the disabled look and the touch target", () => {
  const buttonBase = baseOf(button);
  const names = toggleBase.split(" ");
  for (const required of shared) {
    assert.ok(names.includes(required), `toggle: ${required}`);
    assert.ok(
      buttonBase.split(" ").includes(required) ||
        required === "active:translate-y-px",
      `the button has ${required}`,
    );
  }
  assert.ok(toggleBase.split(" ").includes("pointer-coarse:after:min-w-11"));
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
    const [, strength = "100"] =
      /_(?:(\d+)%|var\(--opacity-(\w+)\))/.exec(value)?.filter(Boolean) ?? [];
    return { role, strength: shareForKey(strength) / 100 };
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
  /hover:bg-\(color:--toggle-ink\)\/(\w+)/.exec(toggle) ?? [];
const wash = shareForKey(hoverStrength) / 100;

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
        ink: contrastRatio(ink, field),
        quiet: contrastRatio(rest, field),
        wash: contrastRatio(ink, mixOnto(ink, field, wash)),
        pressed: contrastRatio(lettersOnFill, fill),
      };
    }
  }
};

// The ink is the letters of the outline look at rest, and the quiet ink those of the ghost look.
test("the letters of every color reach AA at rest in both looks, on the wash and when pressed, in each theme, on the field the page shows", () => {
  let count = 0;
  for (const measure of measures()) {
    count += 1;
    for (const key of ["ink", "quiet", "wash", "pressed"] as const) {
      assert.ok(
        measure[key] >= floor,
        `${measure.label} ${key}: ${measure[key].toFixed(2)}`,
      );
    }
  }
  assert.equal(count, themes.length * 7);
});

// The pixels of the one class with this prefix, such as 40 for `h-10`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const escaped = prefix.replaceAll("[", "\\[").replaceAll("]", "\\]");
  const found = classes.find((name) =>
    new RegExp(`^${escaped}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in ${classes.join(" ")}`);
  return Number(found.slice(prefix.length + 1)) * toggleMeasures.unit;
};

test("every size is the measures: its height, the room at its sides and beside an icon, its gap and its icon", () => {
  const own = sizesOf(toggle);
  for (const size of ["small", "default", "large"] as const) {
    const classes = (own.get(size) ?? "").split(" ");
    assert.equal(
      pixelsOf(classes, "h"),
      toggleMeasures.heights[size],
      `${size} h`,
    );
    assert.equal(
      pixelsOf(classes, "px"),
      toggleMeasures.padding[size],
      `${size} px`,
    );
    assert.equal(
      pixelsOf(classes, "gap"),
      toggleMeasures.gap[size],
      `${size} gap`,
    );
    assert.equal(
      pixelsOf(classes, "has-data-[icon=inline-start]:pl"),
      toggleMeasures.beside[size],
      `${size} beside`,
    );
    assert.ok(
      classes.includes(
        `[&_svg:not([class*='size-'])]:size-${toggleMeasures.icon[size] / toggleMeasures.unit}`,
      ),
      `${size} icon`,
    );
  }
});

test("the line, its share, the wash and the quiet letters of a fixed ink are the measures", () => {
  assert.ok(toggleBase.split(" ").includes("border"));
  assert.equal(toggleMeasures.line, 1, "a class `border` draws one pixel");
  assert.equal(wash * 100, toggleMeasures.wash);
  for (const color of colorRoles) {
    assert.equal(color.line.strength * 100, toggleMeasures.strength, color.key);
  }
  for (const color of colorRoles.slice(5)) {
    assert.equal(
      color.quietInk.strength * 100,
      toggleMeasures.quiet,
      color.key,
    );
  }
});

test("the motion, the nudge and the touch target are the measures, read from the classes", () => {
  const names = toggleBase.split(" ");
  assert.ok(names.includes(layout.durations.motion.utility));
  assert.equal(toggleMeasures.motion, layout.durations.motion.milliseconds);
  assert.equal(toggleMeasures.nudge, 1);
  assert.ok(names.includes("active:translate-y-px"));
  for (const side of ["h", "w"]) {
    assert.ok(
      names.includes(
        `pointer-coarse:after:min-${side}-${toggleMeasures.touch / toggleMeasures.unit}`,
      ),
      side,
    );
  }
});

test("the default is the ghost look in the ink of the theme, at the default size", () => {
  assert.match(
    toggle,
    /defaultVariants:\s*\{\s*color: "ink",\s*variant: "ghost",\s*size: "default",?\s*\}/,
  );
});
