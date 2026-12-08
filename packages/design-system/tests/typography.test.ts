import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { typographyData } from "../source/outputs.ts";
import {
  families,
  letterSpacingEm,
  lineHeightPixels,
  textStyles,
  typographyDocument,
  weights,
} from "../source/typography.ts";

// The owner's rule for every number a person reads: an integer is even or 5, and a decimal is
// judged by its decimal part the same way. So 0.84 and 1.5 pass. The first test lists some that
// fail.
const keepsTheRule = function keepsTheRule(value: number): boolean {
  const [whole = "", decimal] = String(Math.abs(value)).split(".");
  const judged = Number(decimal ?? whole);
  return judged % 2 === 0 || judged === 5;
};

// Every number in a value, including the numbers inside a string such as 14vw.
const numbersIn = function numbersIn(value: unknown): number[] {
  if (typeof value === "number") {
    return [value];
  }
  if (typeof value === "string") {
    return (value.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
  }
  if (typeof value === "object" && value !== null) {
    return Object.values(value).flatMap(numbersIn);
  }
  return [];
};

test("the rule itself reads numbers the way the owner does", () => {
  for (const passing of [0, 2, 5, 400, 0.02, 0.06, 0.08, 1.5, 0.84, -12.48]) {
    assert.ok(keepsTheRule(passing), String(passing));
  }
  for (const failing of [1, 3, 15, 0.03, 0.1, 1.25]) {
    assert.ok(!keepsTheRule(failing), String(failing));
  }
});

test("every number in the token file keeps the numbers rule", () => {
  const numbers = numbersIn(typographyDocument());
  assert.ok(numbers.length > 0);
  for (const value of numbers) {
    assert.ok(keepsTheRule(value), `${value} breaks the numbers rule`);
  }
});

test("every text style resolves to a family, a weight and whole numbers", () => {
  const document = typographyDocument();
  const familyKeys = families(document).map((family) => family.key);
  const weightKeys = weights(document).map((weight) => weight.key);
  const styles = textStyles(document);
  assert.ok(styles.length > 0);
  for (const style of styles) {
    assert.ok(familyKeys.includes(style.family), `${style.key} family`);
    assert.ok(weightKeys.includes(style.weight), `${style.key} weight`);
    assert.equal(style.weightValue % 100, 0, `${style.key} weight`);
    assert.ok(style.size > 0 && style.lineHeight > 0, style.key);
    if (style.smallest !== null) {
      assert.ok(style.smallest < style.size, `${style.key} grows`);
      assert.match(style.rate ?? "", /^\d+(vw|cqi)$/, `${style.key} rate`);
    }
  }
});

test("a style that points at another whole style takes its family and weight", () => {
  const document = structuredClone(typographyDocument());
  const styleGroup = document.text as Record<string, unknown>;
  styleGroup.copy = { $value: "{text.title}" };
  const styles = textStyles(document);
  const title = styles.find((style) => style.key === "title");
  const copy = styles.find((style) => style.key === "copy");
  assert.ok(title && copy);
  assert.equal(copy.family, title.family);
  assert.equal(copy.weight, title.weight);
  assert.equal(copy.weightValue, title.weightValue);
  assert.equal(copy.size, title.size);
  assert.equal(copy.lineHeight, title.lineHeight);
});

test("sizes and the line heights the website sets are even pixels", () => {
  for (const style of textStyles(typographyDocument())) {
    for (const size of [style.size, style.smallest ?? style.size]) {
      assert.equal(size % 2, 0, `${style.key} size ${size}`);
    }
    const pixels = lineHeightPixels(style);
    if (pixels !== null) {
      assert.equal(pixels % 2, 0, `${style.key} line height ${pixels}`);
      // Rounding to the pixel grid moves a line by less than half a pixel.
      assert.ok(
        Math.abs(pixels - style.size * style.lineHeight) < 0.5,
        style.key,
      );
    }
  }
});

test("the letter spacing the page prints keeps the numbers rule", () => {
  for (const style of textStyles(typographyDocument())) {
    const em = letterSpacingEm(style);
    assert.ok(keepsTheRule(em), `${style.key}: ${em}em`);
    // The em value is exact, so it is the same at every size of a fluid style.
    assert.equal(
      Math.round(em * style.size * 100) / 100,
      style.letterSpacing,
      style.key,
    );
  }
});

test("Gilroy and JetBrains Mono lead their families, and a generic family closes each", () => {
  const [sans, mono] = families(typographyDocument());
  assert.equal(sans?.stack[0], "Gilroy");
  assert.equal(sans?.stack.at(-1), "sans-serif");
  assert.equal(mono?.stack[0], "JetBrains Mono");
  assert.equal(mono?.stack.at(-1), "monospace");
});

test("the package carries the code family in every weight a mono style uses", () => {
  const document = typographyDocument();
  const [, mono] = families(document);
  assert.ok(mono, "the mono family");
  const fonts = readFileSync(
    new URL("../source/fonts.css", import.meta.url),
    "utf8",
  );
  const packageName = (mono.stack[0] ?? "").toLowerCase().replaceAll(" ", "-");
  const monoStyles = textStyles(document).filter(
    (style) => style.family === mono.key,
  );
  assert.ok(monoStyles.length > 0, "a style is set in the mono family");
  for (const style of monoStyles) {
    assert.ok(
      fonts.includes(
        `@import "@fontsource/${packageName}/${style.weightValue}.css";`,
      ),
      `fonts.css imports ${packageName} at ${style.weightValue}`,
    );
  }
});

test("the display weight points at one of the weights the system uses", () => {
  const all = weights(typographyDocument());
  const display = all.find((weight) => weight.key === "display");
  assert.ok(display?.alias, "display is an alias");
  const target = all.find((weight) => weight.key === display.alias);
  assert.equal(target?.value, display.value);
  for (const style of textStyles(typographyDocument())) {
    if (style.smallest !== null) {
      assert.equal(
        style.weight,
        "display",
        `${style.key} reads the display weight`,
      );
    }
  }
});

test("the data module names a utility for every style", () => {
  const data = typographyData();
  assert.deepEqual(
    data.styles.map((style) => style.utility),
    textStyles(typographyDocument()).map((style) => `text-${style.key}`),
  );
});
