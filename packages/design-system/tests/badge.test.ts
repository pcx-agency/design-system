import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import {
  channelsFromHex,
  contrastRatio,
  hexFromChannels,
} from "../source/color-math.ts";
import { badgeMeasures as measures } from "../source/components/badge-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { strengths } from "../source/strengths.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf, keyForShare, shareForKey } from "./source-classes.ts";

// The classes of the badge, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/badge.tsx", import.meta.url),
  "utf8",
);

const looks = ["outline", "soft", "solid"];

// A class that sets the color of the line around the badge.
const lineColor = /^border-(transparent|ring|\(color:)/;

// A class that sets the color of the letters.
const textColor = /^text-(\(color:|[a-z-]*ink$)/;

// The classes of one block of the source: the base, or a list of variants.
const classesOf = function classesOf(key: string): string[] {
  const [, classes = ""] =
    new RegExp(`\\b${key}:\\s*"([^"]+)"`).exec(source) ?? [];
  return classes.split(" ");
};

const colorKeys = [
  "deep-tech-purple",
  "electric-blue",
  "digital-pink",
  "innovation-yellow",
  "ink",
  "dark-ink",
  "light-ink",
];

const base = baseOf(source).split(" ");

test("the base of the badge names no color for the line or the letters", () => {
  assert.ok(base.includes("border"), "the base sets the width of the line");
  assert.deepEqual(
    base.filter((name) => lineColor.test(name) || textColor.test(name)),
    [],
  );
});

// With the merge left out, as when a link takes the classes of the badge: every color in
// every look names exactly one color of the line and one of the letters.
test("the words of the badge are the label in capitals, which every such label shares", () => {
  assert.match(source, /textClasses\.capitals,/);
  assert.ok(base.includes("text-label"));
  assert.ok(base.includes("uppercase"));
});

test("every color in every look names one color of the line and one of the letters", () => {
  const compounds = source.slice(source.indexOf("compoundVariants"));
  assert.equal(
    compounds.split(/defaultVariants/)[0]?.match(/border-|text-\(|-ink/g),
    null,
    "a compound variant names no line or letter color",
  );
  for (const color of colorKeys) {
    const colorClasses = [...classesOf(`"?${color}"?`)];
    for (const look of looks) {
      const all = [...base, ...colorClasses, ...classesOf(look)];
      const lines = all.filter((name) => lineColor.test(name));
      const letters = all.filter((name) => textColor.test(name));
      assert.equal(lines.length, 1, `${color} ${look} line: ${lines}`);
      assert.equal(letters.length, 1, `${color} ${look} letters: ${letters}`);
    }
  }
});

test("a disabled badge takes half the strength and no pointer, as an attribute and as data", () => {
  for (const name of [
    "disabled:pointer-events-none",
    "disabled:opacity-50",
    "data-disabled:pointer-events-none",
    "data-disabled:opacity-50",
  ]) {
    assert.ok(base.includes(name), name);
  }
});

// What each color of the badge sets: the role behind each of its variables.
const colorRoles = [
  ...source.matchAll(/^\s*"?([a-z-]+)"?:\s*"(\[--badge-fill:[^"]+)"/gm),
].map(([, key = "", classes = ""]) => {
  const role = function role(name: string): string {
    const [, value = ""] =
      new RegExp(`\\[--badge-${name}:var\\(--role-([a-z-]+)\\)\\]`).exec(
        classes,
      ) ?? [];
    return value;
  };
  return {
    key,
    fill: role("fill"),
    lettersOnFill: role("fill-ink"),
    strongFill: role("fill-strong"),
    ink: role("ink"),
  };
});

test("the badge has the seven colors of the button, each with its four roles", () => {
  assert.deepEqual(
    colorRoles.map((entry) => entry.key),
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
  for (const entry of colorRoles) {
    assert.ok(
      entry.fill && entry.lettersOnFill && entry.strongFill && entry.ink,
    );
  }
});

const floor = 4.5;

// The color of a wash over the ground: the ink at that strength, with the ground behind it.
const mixOnto = function mixOnto(
  ink: string,
  ground: string,
  strength: number,
): string {
  const top = channelsFromHex(ink);
  const under = channelsFromHex(ground);
  const [red = 0, green = 0, blue = 0] = top.map(
    (value, index) => value * strength + (under[index] ?? 0) * (1 - strength),
  );
  return hexFromChannels([red, green, blue]);
};

// The strengths of the washes the badge names for its ink: at rest in the soft look, and
// under the pointer in the soft and outline looks.
const washes = [...source.matchAll(/bg-\(color:--badge-ink\)\/(\w+)/g)].map(
  (match) => shareForKey(match[1] ?? "") / 100,
);

// The two inks that stay the same in every theme stand on their own field, not on the ground.
const standingField: Record<string, string> = {
  "dark-ink": "light-ink",
  "light-ink": "dark-ink",
};

test("the soft look of each color reaches AA on its wash, in each theme", () => {
  assert.ok(washes.length > 0);
  for (const theme of themes) {
    const document = themeDocument(theme);
    for (const entry of colorRoles) {
      const ground = resolveColor(
        document,
        `role.${standingField[entry.key] ?? "ground"}`,
      );
      const ink = resolveColor(document, `role.${entry.ink}`);
      assert.equal(ink.alpha, 1, `${theme} ${entry.ink} is opaque`);
      for (const strength of [0, ...washes]) {
        const behind = mixOnto(ink.hex, ground.hex, strength);
        const ratio = contrastRatio(ink.hex, behind);
        assert.ok(
          ratio >= floor,
          `${theme} ${entry.key} on a wash of ${strength}: ${ratio.toFixed(2)}`,
        );
      }
    }
  }
});

test("the outline of every color reads its ink for the line, the letters and the dot", () => {
  const outline = classesOf("outline");
  assert.ok(outline.includes("border-(color:--badge-ink)/line"));
  assert.ok(outline.includes("text-(color:--badge-ink)"));
  assert.ok(outline.includes("[--badge-dot:var(--badge-ink)]"));
  for (const name of ["--badge-line", "--badge-quiet-ink", "--badge-dot-ink"]) {
    assert.ok(!source.includes(name), `${name} is gone`);
  }
  for (const role of ["strong-line", "muted-ink", "accent"]) {
    assert.ok(
      !source.includes(`--role-${role}`),
      `${role} is not in the badge`,
    );
  }
});

test("the letters of the ink outline reach AA on the ground and on the wash under the pointer, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground");
    const ink = resolveColor(document, "role.ink");
    for (const behind of [
      ground.hex,
      mixOnto(ink.hex, ground.hex, strengths.quiet.percent / 100),
    ]) {
      const ratio = contrastRatio(ink.hex, behind);
      assert.ok(ratio >= floor, `${theme}: ${ratio.toFixed(2)}`);
    }
  }
});

test("the solid look of each color reaches AA, at rest and under the pointer, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    for (const entry of colorRoles) {
      const letters = resolveColor(document, `role.${entry.lettersOnFill}`);
      for (const field of [entry.fill, entry.strongFill]) {
        const behind = resolveColor(document, `role.${field}`);
        const ratio = contrastRatio(letters.hex, behind.hex);
        assert.ok(
          ratio >= floor,
          `${theme} ${entry.lettersOnFill} on ${field}: ${ratio.toFixed(2)}`,
        );
      }
    }
  }
});

// The pixels of the one class with this prefix, such as 24 for `h-6`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in ${classes.join(" ")}`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

// The classes of one size, from the block of the sizes.
const sizeOf = function sizeOf(name: string): string[] {
  const block = source.slice(source.indexOf("size: {"));
  const [, classes = ""] =
    new RegExp(`\\b${name}:\\s*"([^"]+)"`).exec(block) ?? [];
  return classes.split(" ");
};

test("every size is the measures: its height, the room at its sides and its gap", () => {
  for (const size of ["default", "large"] as const) {
    const classes = sizeOf(size);
    assert.equal(pixelsOf(classes, "h"), measures.heights[size], `${size} h`);
    assert.equal(pixelsOf(classes, "px"), measures.padding[size], `${size} px`);
    assert.equal(pixelsOf(classes, "gap"), measures.gap[size], `${size} gap`);
    // On the side of the dot the room is less, by half a unit of space.
    const [, room = ""] =
      new RegExp(
        `point: true, size: "${size}", className: "pl-([\\d.]+)"`,
      ).exec(source) ?? [];
    assert.equal(Number(room) * measures.unit, measures.beside[size], size);
    assert.equal(
      measures.padding[size] - measures.beside[size],
      measures.unit / 2,
    );
  }
});

test("the dot is the measure, a circle in the color its look names", () => {
  const point = classesOf("true");
  assert.ok(point.includes(`before:size-${measures.dot / measures.unit}`));
  assert.ok(point.includes("before:rounded-full"));
  assert.ok(point.includes("before:bg-(color:--badge-dot)"));
});

test("the line of the outline look and the washes are the shares of the measures", () => {
  const { quiet, strong } = measures.washes;
  assert.ok(base.includes("border"));
  assert.equal(measures.line, 1, "a class `border` draws one pixel");
  assert.ok(
    classesOf("outline").includes(
      `border-(color:--badge-ink)/${keyForShare(measures.strength)}`,
    ),
  );
  assert.ok(
    classesOf("soft").includes(`bg-(color:--badge-ink)/${keyForShare(quiet)}`),
  );
  assert.ok(
    classesOf("soft").includes(
      `[&:is(a,button)]:hover:bg-(color:--badge-ink)/${keyForShare(strong)}`,
    ),
  );
  assert.ok(
    classesOf("outline").includes(
      `[&:is(a,button)]:hover:bg-(color:--badge-ink)/${keyForShare(quiet)}`,
    ),
  );
});

// What the badge shares with the button, for a badge that is a link or a button.
test("the focus outline is the button's, its color named at all times", () => {
  for (const name of [
    "outline-focus",
    "focus-visible:outline-(length:--line-strong)",
    "focus-visible:outline-offset-focus",
  ]) {
    assert.ok(base.includes(name), name);
  }
});

test("a badge that is a link or a button takes the touch target of the button, and only such a badge", () => {
  const press = "pointer-coarse:[&:is(a,button)]:after:";
  for (const name of [
    "absolute",
    "top-1/2",
    "left-1/2",
    "size-full",
    `min-h-${measures.touch / measures.unit}`,
    `min-w-${measures.touch / measures.unit}`,
    "-translate-1/2",
  ]) {
    assert.ok(base.includes(`${press}${name}`), name);
  }
  assert.ok(base.includes("relative"));
  // No other class of the badge draws a target or answers the pointer for every badge.
  assert.ok(!base.some((name) => name.startsWith("pointer-coarse:after:")));
  assert.ok(!source.split(/[\s"`]/).some((name) => /^hover:/.test(name)));
});

test("the motion is the measure, read from the classes", () => {
  assert.ok(base.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
});

test("the badge is a pill, by the token of the pill", () => {
  assert.ok(base.includes("rounded-pill"));
});

test("the default is the outline look in the ink of the theme, at the default size and with no dot", () => {
  assert.match(
    source,
    /defaultVariants:\s*\{\s*color: "ink",\s*variant: "outline",\s*size: "default",\s*point: false,?\s*\}/,
  );
});
