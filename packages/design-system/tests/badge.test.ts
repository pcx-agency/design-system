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

const base = (/cva\(\s*"([^"]+)"/.exec(source)?.[1] ?? "").split(" ");

test("the base of the badge names no color for the line or the letters", () => {
  assert.ok(base.includes("border"), "the base sets the width of the line");
  assert.deepEqual(
    base.filter((name) => lineColor.test(name) || textColor.test(name)),
    [],
  );
});

// With the merge left out, as when a link takes the classes of the badge: every color in
// every look names exactly one color of the line and one of the letters.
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
    fillInk: role("fill-ink"),
    fillStrong: role("fill-strong"),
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
    assert.ok(entry.fill && entry.fillInk && entry.fillStrong && entry.ink);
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
const washes = [...source.matchAll(/bg-\(color:--badge-ink\)\/(\d+)/g)].map(
  (match) => Number(match[1]) / 100,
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
  assert.ok(outline.includes("border-(color:--badge-ink)/40"));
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
    for (const behind of [ground.hex, mixOnto(ink.hex, ground.hex, 0.1)]) {
      const ratio = contrastRatio(ink.hex, behind);
      assert.ok(ratio >= floor, `${theme}: ${ratio.toFixed(2)}`);
    }
  }
});

test("the solid look of each color reaches AA, at rest and under the pointer, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    for (const entry of colorRoles) {
      const letters = resolveColor(document, `role.${entry.fillInk}`);
      for (const field of [entry.fill, entry.fillStrong]) {
        const behind = resolveColor(document, `role.${field}`);
        const ratio = contrastRatio(letters.hex, behind.hex);
        assert.ok(
          ratio >= floor,
          `${theme} ${entry.fillInk} on ${field}: ${ratio.toFixed(2)}`,
        );
      }
    }
  }
});
