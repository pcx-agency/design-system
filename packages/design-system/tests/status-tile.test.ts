import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { statuses } from "../source/statuses.ts";
import { resolveColor } from "../source/tokens.ts";

import { keyForShare } from "./source-classes.ts";

// The classes of the tile, read from its source: a test can't run the component itself.
// Comments are cut away, so a note about a rule is not a breach.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};
const code = read("status-tile.tsx").replace(/^\s*\/\/.*$/gm, "");
const icons = read("icons.tsx");

// The unit of space, which the classes count in, and what the tile measures: the tile, a
// square, the sign inside it in pixels, and the wash of the tile in each theme as a share of
// its ink. The Alert and the Toast show these numbers on their pages, and their own tests hold
// their measures to the classes here.
const unit = 4;
const measures = { size: 28, sign: 16, wash: { light: 16, dark: 24 } } as const;

// The classes of a named constant in the source.
const classesOf = function classesOf(name: string) {
  const [, text = ""] =
    new RegExp(`const ${name} =\\s*"([^"]+)"`).exec(code) ?? [];
  assert.notEqual(text, "", name);
  return text.split(" ");
};

const tile = classesOf("tileClasses");
const inTile = classesOf("classesInTile");

test("the tile is a small square of 28 pixels, washed in the ink it is given", () => {
  for (const name of [
    `size-${measures.size / unit}`,
    `bg-current/${keyForShare(measures.wash.dark)}`,
    `light:bg-current/${keyForShare(measures.wash.light)}`,
    "rounded-control-in-1",
    "shrink-0",
    "items-center",
    "justify-center",
  ]) {
    assert.ok(tile.includes(name), name);
  }
  // No solid field, no line, no shadow and no color of its own: the ink is all it takes.
  assert.ok(!tile.includes("bg-current"));
  assert.doesNotMatch(
    code,
    /shadow|ring-|gradient|border|#[0-9a-f]{3,8}\b|rgb\(/i,
  );
});

test("what stands in a tile is 16 pixels, in the ink of the tile", () => {
  assert.deepEqual(inTile, [`size-${measures.sign / unit}`]);
  assert.match(code, /<Sign className=\{classesInTile\} \/>/);
  assert.match(code, /<Spinner label="" className=\{classesInTile\} \/>/);
});

test("each status has its sign, drawn alone: no circle stands inside the tile", () => {
  for (const { key } of statuses) {
    const name = `IconSign${key.charAt(0).toUpperCase()}${key.slice(1)}`;
    assert.match(code, new RegExp(`${key}: ${name},`), key);
    const start = icons.indexOf(`export const ${name} =`);
    assert.notEqual(start, -1, name);
    const next = icons.indexOf("\nexport const ", start + 1);
    const drawn = icons.slice(start, next === -1 ? undefined : next);
    assert.doesNotMatch(drawn, /<(?:circle|Circle\w*|Info)\b/, name);
    assert.match(drawn, /\{\.\.\.propsFrom\(propsSign, props\)\}/, name);
  }
  // The sign is a heavier line than a mark, 2 and not 1.5 on the grid of 16, scaled to the grid
  // of Lucide as a mark's is, and is hidden from a screen reader as a mark is.
  assert.match(icons, /const strokeInSet = 1\.5;/);
  assert.match(icons, /const strokeInSign = 2;/);
  assert.match(
    icons,
    /const propsSign = \{\s*\.\.\.propsMark,\s*strokeWidth: \(strokeInSign \* lucideSize\) \/ sizeInSet,\s*\} as const;/,
  );
});

test("the tile says its status in an unseen word, never by color alone", () => {
  assert.match(code, /const \{ ink, word \} = statusMarks\[status\];/);
  assert.match(code, /<span className="sr-only">\{word\}: <\/span>/);
  assert.match(code, /data-slot="status-tile"/);
  assert.match(code, /data-status=\{status\}/);
});

test("every status is drawn the same way: a warning has no color of its own", () => {
  assert.match(code, /className=\{classNames\(tileClasses, ink, className\)\}/);
  assert.doesNotMatch(code, /innovation-yellow|isYellow/);
});

test("the tile of work under way is Electric Blue, with the spinner and no word of a status", () => {
  const start = code.indexOf("export const WaitingTile =");
  assert.notEqual(start, -1);
  const waiting = code.slice(start);
  assert.match(
    waiting,
    /classNames\(tileClasses, "text-electric-blue-ink", className\)/,
  );
  assert.match(waiting, /data-status="waiting"/);
  assert.doesNotMatch(waiting, /sr-only/);
});

test("the sign reaches three to one on its tile for every status, and the spinner too, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const hex = (role: string) => resolveColor(document, `role.${role}`).hex;
    const ground = hex("ground");
    const inks: [string, string][] = statuses.map(({ key }) => [
      key,
      hex(`${key}-ink`),
    ]);
    inks.push(["waiting", hex("electric-blue-ink")]);
    for (const [key, ink] of inks) {
      // The tile on the ground of the page, as in a toast. The test of the Alert holds the
      // tile on the field of an alert.
      const fill = mixOnto(ink, ground, measures.wash[theme] / 100);
      const ratio = contrastRatio(ink, fill);
      assert.ok(ratio >= 3, `${theme} ${key}: ${ratio.toFixed(2)}`);
    }
  }
});
