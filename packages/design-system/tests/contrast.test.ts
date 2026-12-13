import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  channelsFromHex,
  contrastRatio,
  hexFromChannels,
  wcagLevel,
} from "../source/color-math.ts";
import {
  colorData,
  measurePair,
  themeDocument,
  themes,
} from "../source/outputs.ts";
import { pairsAllowed, pairsRefused } from "../source/pairs.ts";
import { recipes } from "../source/recipes.ts";
import { resolveColor } from "../source/tokens.ts";

import { shareForKey } from "./source-classes.ts";

const floor = 4.5;

test("the levels follow WCAG for normal text", () => {
  assert.equal(wcagLevel(7), "AAA");
  assert.equal(wcagLevel(6.98), "AA");
  assert.equal(wcagLevel(4.5), "AA");
  assert.equal(wcagLevel(4.48), "Fail");
  assert.equal(contrastRatio("#000000", "#FFFFFF"), 21);
});

test("every allowed pair reaches AA", () => {
  const document = themeDocument("dark");
  assert.ok(pairsAllowed.length > 0);
  for (const pair of pairsAllowed) {
    const measure = measurePair(pair, document);
    assert.ok(
      measure.ratio >= floor && measure.level !== "Fail",
      `${measure.text.name} on ${measure.ground.name}: ${measure.ratio}`,
    );
  }
});

test("every refused pair stays below AA", () => {
  const document = themeDocument("dark");
  for (const pair of pairsRefused) {
    assert.equal(measurePair(pair, document).level, "Fail");
  }
});

test("the published levels are computed from the codes", () => {
  const data = colorData();
  for (const measure of [
    ...data.pairs.groups.flatMap((group) => group.pairs),
    ...data.pairs.refused,
  ]) {
    const ratio = contrastRatio(measure.text.hex, measure.ground.hex);
    assert.equal(measure.level, wcagLevel(ratio));
  }
});

test("the text roles reach AA on the ground in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground");
    for (const role of [
      "ink",
      "soft-ink",
      "muted-ink",
      "action",
      "selection-ink",
    ]) {
      const color = resolveColor(document, `role.${role}`);
      const behind =
        role === "selection-ink"
          ? resolveColor(document, "role.selection")
          : ground;
      assert.equal(color.alpha, 1, `${theme} ${role} is opaque`);
      const ratio = contrastRatio(color.hex, behind.hex);
      assert.ok(ratio >= floor, `${theme} ${role}: ${ratio.toFixed(2)}`);
    }
  }
});

// The fields a component fills, each with the letters that stand on it: the four brand colors,
// the ink of the theme, and the two inks that stay the same in every theme.
const lettersOnFills = [
  ...recipes.flatMap((recipe) => [
    { letters: `${recipe.key}-fill-ink`, field: `${recipe.key}-fill` },
    { letters: `${recipe.key}-fill-ink`, field: `${recipe.key}-fill-strong` },
  ]),
  { letters: "ground", field: "ink" },
  { letters: "ground", field: "ink-strong" },
  { letters: "light-ink", field: "dark-ink" },
  { letters: "light-ink", field: "dark-ink-strong" },
  { letters: "dark-ink", field: "light-ink" },
  { letters: "dark-ink", field: "light-ink-strong" },
];

test("the letters on a filled field reach AA in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    for (const { letters, field } of lettersOnFills) {
      const text = resolveColor(document, `role.${letters}`);
      const behind = resolveColor(document, `role.${field}`);
      assert.equal(text.alpha, 1, `${theme} ${letters} is opaque`);
      assert.equal(behind.alpha, 1, `${theme} ${field} is opaque`);
      const ratio = contrastRatio(text.hex, behind.hex);
      assert.ok(
        ratio >= floor,
        `${theme} ${letters} on ${field}: ${ratio.toFixed(2)}`,
      );
    }
  }
});

// The inks a quiet component takes on the ground.
const inksOnGround = [...recipes.map((recipe) => `${recipe.key}-ink`), "ink"];

// A quiet button lays a wash of its own ink under its letters. The strongest wash is the one
// its classes name.
const buttonSource = readFileSync(
  new URL("../source/components/button.tsx", import.meta.url),
  "utf8",
);

// The line of an outline is not behind any letters, so only the fills count.
const washes = [
  ...buttonSource.matchAll(/bg-\(color:--button-ink\)\/(\w+)/g),
].map((match) => shareForKey(match[1] ?? "") / 100);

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

test("a colored ink reaches AA on the ground and on its own wash, in each theme", () => {
  assert.ok(washes.length > 0);
  const strongest = Math.max(...washes);
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground");
    for (const role of inksOnGround) {
      const ink = resolveColor(document, `role.${role}`);
      assert.equal(ink.alpha, 1, `${theme} ${role} is opaque`);
      for (const strength of [0, strongest]) {
        const behind = mixOnto(ink.hex, ground.hex, strength);
        const ratio = contrastRatio(ink.hex, behind);
        assert.ok(
          ratio >= floor,
          `${theme} ${role} on a wash of ${strength}: ${ratio.toFixed(2)}`,
        );
      }
    }
  }
});

// A focus outline is a line, not text: WCAG asks 3 to 1 against what it stands on. On a field
// that stays dark or light in every theme, the outline takes the role for that field.
const lineFloor = 3;

const outlinesOnGrounds = [
  { outline: "focus", behind: "ground" },
  { outline: "focus-on-dark", behind: "dark-ink" },
  { outline: "focus-on-dark", behind: "deep-tech-purple-fill" },
  { outline: "focus-on-light", behind: "light-ink" },
  { outline: "focus-on-light", behind: "innovation-yellow-fill" },
];

test("the focus outline can be seen on the ground and on each field, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    for (const { outline, behind } of outlinesOnGrounds) {
      const line = resolveColor(document, `role.${outline}`);
      const under = resolveColor(document, `role.${behind}`);
      assert.equal(line.alpha, 1, `${theme} ${outline} is opaque`);
      const ratio = contrastRatio(line.hex, under.hex);
      assert.ok(
        ratio >= lineFloor,
        `${theme} ${outline} on ${behind}: ${ratio.toFixed(2)}`,
      );
    }
  }
});

test("the ink on each shade is the one with the higher contrast", () => {
  const document = themeDocument("dark");
  const inks = ["slate.950", "slate.50"].map((path) => ({
    variable: `var(--color-${path.replace(".", "-")})`,
    hex: resolveColor(document, path).hex,
  }));
  const data = colorData();
  for (const scale of [...data.brands, data.neutral]) {
    for (const shade of scale.shades) {
      const [best] = [...inks].sort(
        (left, right) =>
          contrastRatio(right.hex, shade.hex) -
          contrastRatio(left.hex, shade.hex),
      );
      assert.equal(shade.ink, best?.variable, shade.token);
    }
  }
});

test("every pair of brand codes is either allowed both ways or refused", () => {
  const codes = colorData().brands.map(
    (brand) => `{${brand.key}.${brand.anchor}}`,
  );
  const isListed = function isListed(
    pairs: readonly { text: string; ground: string }[],
    text: string,
    ground: string,
  ): boolean {
    return pairs.some((pair) => pair.text === text && pair.ground === ground);
  };
  for (const first of codes) {
    for (const second of codes) {
      if (first === second) {
        continue;
      }
      const isAllowed =
        isListed(pairsAllowed, first, second) &&
        isListed(pairsAllowed, second, first);
      const isRefused =
        isListed(pairsRefused, first, second) ||
        isListed(pairsRefused, second, first);
      assert.ok(isAllowed !== isRefused, `${first} with ${second}`);
    }
  }
});
