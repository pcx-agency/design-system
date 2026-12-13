import assert from "node:assert/strict";
import { test } from "node:test";

import { channelsFromHex, toOklch } from "../source/color-math.ts";
import {
  colorTokens,
  scaleFor,
  slateTokens,
  themeDocument,
} from "../source/outputs.ts";
import { recipes, steps } from "../source/recipes.ts";
import { resolveColor } from "../source/tokens.ts";

// The scales the owner accepted, from 50 to 950. The generator must reproduce them exactly.
const accepted: Record<string, readonly string[]> = {
  "deep-tech-purple": [
    "#F3F5FF",
    "#E6EAFF",
    "#D1D6FF",
    "#B4B8FF",
    "#9490FF",
    "#7B6AFF",
    "#6740FA",
    "#5227D0",
    "#4021A3",
    "#2E1A72",
    "#19103B",
  ],
  "electric-blue": [
    "#F4F9FF",
    "#DCECFD",
    "#BEDDFD",
    "#8FC9FE",
    "#53ABFF",
    "#1F8BFF",
    "#006DEA",
    "#005AD1",
    "#0044AF",
    "#103C86",
    "#112652",
  ],
  "digital-pink": [
    "#FEF2F7",
    "#FFE6F1",
    "#FFCDE4",
    "#FFA6CE",
    "#FF4FA3",
    "#F90084",
    "#DC0063",
    "#B8004A",
    "#A0003F",
    "#880037",
    "#52001C",
  ],
  "innovation-yellow": [
    "#FFFCEB",
    "#FFF7CD",
    "#FFEEA3",
    "#FFD84D",
    "#FCC310",
    "#EBAB10",
    "#CE871A",
    "#A3611C",
    "#854C1C",
    "#6F3F1E",
    "#40210E",
  ],
};

// The brand codes and their anchors are fixed.
const codesAtAnchors = [
  { key: "deep-tech-purple", code: "#2E1A72", anchor: 900 },
  { key: "electric-blue", code: "#1F8BFF", anchor: 500 },
  { key: "digital-pink", code: "#FF4FA3", anchor: 400 },
  { key: "innovation-yellow", code: "#FFD84D", anchor: 300 },
];

test("the four scales are the brand scales, in order", () => {
  assert.deepEqual(
    recipes.map((recipe) => recipe.key),
    Object.keys(accepted),
  );
});

test("each brand code sits exactly at its anchor step", () => {
  const document = themeDocument("dark");
  for (const { key, code, anchor } of codesAtAnchors) {
    const recipe = recipes.find((entry) => entry.key === key);
    assert.ok(recipe, key);
    assert.equal(recipe.code, code, key);
    assert.equal(recipe.anchor, anchor, key);
    assert.equal(scaleFor(recipe)[recipe.anchor], code, key);
    assert.equal(resolveColor(document, `${key}.${anchor}`).hex, code, key);
  }
});

test("each scale equals the accepted scale", () => {
  for (const recipe of recipes) {
    const scale = scaleFor(recipe);
    assert.deepEqual(
      steps.map((step) => scale[step]),
      accepted[recipe.key],
      recipe.key,
    );
  }
});

test("the token file holds the same codes as the recipes", () => {
  const document = colorTokens();
  for (const recipe of recipes) {
    const scale = scaleFor(recipe);
    for (const step of steps) {
      assert.equal(
        resolveColor(document, `${recipe.key}.${step}`).hex,
        scale[step],
        `${recipe.key}.${step}`,
      );
    }
  }
});

test("lightness falls from 50 to 950 in every scale, Slate included", () => {
  const document = themeDocument("dark");
  const families = [...recipes.map((recipe) => recipe.key), "slate"];
  for (const family of families) {
    const lightness = steps.map(
      (step) =>
        toOklch(
          channelsFromHex(resolveColor(document, `${family}.${step}`).hex),
        )[0],
    );
    lightness.slice(1).forEach((value, index) => {
      assert.ok(
        value < (lightness[index] ?? 0),
        `${family}: step ${steps[index + 1]} is not darker than step ${steps[index]}`,
      );
    });
  }
});

test("Slate has every step, read from Tailwind", () => {
  const document = slateTokens();
  for (const step of steps) {
    const color = resolveColor(document, `slate.${step}`);
    assert.equal(color.colorSpace, "oklch");
    assert.match(color.hex, /^#[0-9A-F]{6}$/);
  }
});
