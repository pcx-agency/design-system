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
  for (const measure of [
    ...colorData().pairs.allowed,
    ...colorData().pairs.refused,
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
