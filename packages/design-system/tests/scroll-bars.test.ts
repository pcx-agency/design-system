import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { measuresForScroll as measures } from "../source/components/scroll-area-measures.ts";

// The bars of the browser take the look of the bar of the Scroll area, from one block of base
// styles in the stylesheet of the components. This test reads that stylesheet as text, holds
// its numbers to `measuresForScroll`, and holds every part to it: no part draws a bar of its own.

const css = readFileSync(
  new URL("../source/components.css", import.meta.url),
  "utf8",
).replace(/\/\*[\s\S]*?\*\//g, "");

const areaSource = readFileSync(
  new URL("../source/components/scroll-area.tsx", import.meta.url),
  "utf8",
);

// The text inside the braces that open right after `head`, matched to their closing brace.
const insideOf = function insideOf(text: string, head: string): string {
  const start = text.indexOf(head);
  assert.notEqual(start, -1, head);
  const open = text.indexOf("{", start + head.length);
  let depth = 0;
  for (let index = open; index < text.length; index += 1) {
    if (text[index] === "{") depth += 1;
    if (text[index] === "}") depth -= 1;
    if (depth === 0) return text.slice(open + 1, index);
  }
  assert.fail(`no end to ${head}`);
};

// The declarations of one rule, by its exact selector, as a map of property to value.
const ruleOf = function ruleOf(text: string, selector: string) {
  const found = new RegExp(
    `(?:^|[},])\\s*${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*[,{]`,
  ).exec(text);
  assert.ok(found, selector);
  const body = insideOf(text.slice(found.index), selector);
  return new Map(
    body
      .split(";")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const colon = line.indexOf(":");
        return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
      }),
  );
};

const base = insideOf(css, "@layer base");
const pieces = insideOf(base, "@supports selector(::-webkit-scrollbar-thumb)");
const standard = insideOf(
  base,
  "@supports not selector(::-webkit-scrollbar-thumb)",
);

const pixels = function pixels(value: number) {
  return `${value}px`;
};

test("the bars stand in the base layer, so a class on a part still wins", () => {
  assert.ok(base.includes("::-webkit-scrollbar"));
  // Outside the base layer, nothing in the stylesheet names a bar.
  const outside = css.replace(insideOf(css, "@layer base"), "");
  assert.doesNotMatch(outside, /scrollbar/);
});

test("the two ways never meet: the pieces where a thumb can be styled, the standard elsewhere", () => {
  assert.doesNotMatch(pieces, /scrollbar-(?:width|color)/);
  assert.doesNotMatch(standard, /::-webkit-scrollbar/);
});

test("the lane is 12 pixels, with no track, no corner and no arrows", () => {
  const lane = ruleOf(pieces, "::-webkit-scrollbar");
  assert.equal(lane.get("width"), pixels(measures.bar.width));
  assert.equal(lane.get("height"), pixels(measures.bar.width));
  assert.equal(lane.get("background"), "transparent");
  for (const name of [
    "::-webkit-scrollbar-track",
    "::-webkit-scrollbar-track-piece",
    "::-webkit-scrollbar-corner",
  ]) {
    assert.equal(ruleOf(pieces, name).get("background"), "transparent", name);
  }
  assert.equal(
    ruleOf(pieces, "::-webkit-scrollbar-button").get("display"),
    "none",
  );
});

test("the thumb is 4 pixels thick with round ends, held 4 pixels clear of its lane all round", () => {
  const thumb = ruleOf(pieces, "::-webkit-scrollbar-thumb");
  // The clear border is the room of the bar on every side of the line, and the lane less that
  // room on both sides is the thickness of the thumb.
  assert.equal(
    thumb.get("border"),
    `${pixels(measures.bar.padding)} solid transparent`,
  );
  assert.equal(
    measures.bar.width - 2 * measures.bar.padding,
    measures.thumb.width,
  );
  assert.equal(thumb.get("border-radius"), "calc(infinity * 1px)");
  // The line shows inside the border only, and is never shorter than the Scroll area's thumb.
  assert.match(thumb.get("background") ?? "", / padding-box$/);
  const least = `calc(${pixels(measures.thumb.minimum)} + 2 * ${pixels(measures.bar.padding)})`;
  assert.equal(thumb.get("min-width"), least);
  assert.equal(thumb.get("min-height"), least);
});

test("the thumb is Slate at rest and the ink under the pointer and while pressed, as in the area", () => {
  const thumb = ruleOf(pieces, "::-webkit-scrollbar-thumb");
  assert.equal(thumb.get("background"), "var(--role-field-line) padding-box");
  for (const state of [":hover", ":active"]) {
    assert.equal(
      ruleOf(pieces, `::-webkit-scrollbar-thumb${state}`).get(
        "background-color",
      ),
      "var(--role-ink)",
      state,
    );
  }
  // The same two roles the thumb of the Scroll area draws, so the two bars are one.
  assert.ok(areaSource.includes("bg-field-line"));
  assert.ok(areaSource.includes("group-hover/bar:bg-ink"));
});

test("every other browser takes the thin bar of the system, in the same colors", () => {
  const all = ruleOf(standard, "*");
  assert.equal(all.get("scrollbar-width"), "thin");
  assert.equal(
    all.get("scrollbar-color"),
    "var(--role-field-line) transparent",
  );
});

// Every source of the package, comments cut away, so a note about a bar is no breach.
const folder = new URL("../source/components/", import.meta.url);
const sources = readdirSync(folder)
  .filter((name) => /\.tsx?$/.test(name))
  .map((name) => ({
    name,
    code: readFileSync(new URL(name, folder), "utf8").replace(
      /^\s*\/\/.*$/gm,
      "",
    ),
  }));

test("no part names a width or a color for its own bar, and hiding one is allowed", () => {
  for (const { name, code } of sources) {
    for (const [, value = ""] of code.matchAll(/scrollbar-width:([\w-]+)/g)) {
      assert.equal(value, "none", `${name}: scrollbar-width:${value}`);
    }
    assert.doesNotMatch(code, /scrollbar-color|scrollbar-gutter/, name);
    assert.doesNotMatch(code, /scrollbar-(?:thin|none|auto)\b/, name);
    for (const [found] of code.matchAll(
      /\[&::-webkit-scrollbar[\w-]*\]:[\w-[\]]+/g,
    )) {
      assert.match(found, /\]:hidden$/, `${name}: ${found}`);
    }
  }
});

test("a part that hides its bar hides it in every browser", () => {
  for (const { name, code } of sources) {
    const hides = code.includes("[scrollbar-width:none]");
    const hidesPieces = code.includes("[&::-webkit-scrollbar]:hidden");
    assert.equal(hides, hidesPieces, name);
  }
});
