import assert from "node:assert/strict";
import { test } from "node:test";

import { contrastRatio, wcagLevel } from "../source/color-math.ts";
import {
  colorData,
  measurePair,
  themeDocument,
  themes,
} from "../source/outputs.ts";
import { pairsAllowed, pairsRefused } from "../source/pairs.ts";
import { resolveColor } from "../source/tokens.ts";

const floor = 4.5;

test("the levels follow WCAG for normal text", () => {
  assert.equal(wcagLevel(7), "AAA");
  assert.equal(wcagLevel(6.99), "AA");
  assert.equal(wcagLevel(4.5), "AA");
  assert.equal(wcagLevel(4.49), "Fail");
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
