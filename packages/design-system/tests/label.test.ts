import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { measuresForLabel as measures } from "../source/components/label-measures.ts";

const source = readFileSync(
  new URL("../source/components/label.tsx", import.meta.url),
  "utf8",
);

const [, text = ""] = /classesForLabel =\s*"([^"]+)"/.exec(source) ?? [];
const classes = text.split(" ");

test("the label is small, semi-bold and in the ink, and it can't be selected", () => {
  for (const name of [
    "text-small",
    "font-semi-bold",
    "text-ink",
    "select-none",
  ]) {
    assert.ok(classes.includes(name), name);
  }
});

test("the label dims to half inside something that is disabled", () => {
  assert.ok(classes.includes("in-data-disabled:opacity-50"));
  assert.ok(classes.includes("in-data-disabled:pointer-events-none"));
});

test("the label must name its control through for, and hands it to the label of the browser", () => {
  assert.match(source, /\n {2}for: string;/);
  assert.match(source, /for: control,/);
  assert.match(source, /htmlFor=\{control\}/);
});

test("the label takes the name of HTML only, never the name React has for it", () => {
  assert.match(source, /"className" \| "htmlFor"/);
});

test("the label spreads the props of the caller last, as every other part does", () => {
  assert.match(
    source,
    /className=\{classNames\(classesForLabel, className\)\}\s*\{\.\.\.props\}\s*\/>/,
  );
});

test("the style, the weight and the dim of the label are the measures, read from the classes", () => {
  assert.ok(classes.includes(`text-${measures.style}`));
  assert.ok(classes.includes(`font-${measures.weight}`));
  assert.ok(classes.includes(`in-data-disabled:opacity-${measures.dim}`));
});
