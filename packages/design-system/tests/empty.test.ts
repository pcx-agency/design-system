import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { avatarMeasures } from "../source/components/avatar-measures.ts";
import { emptyMeasures as measures } from "../source/components/empty-measures.ts";
import { layerClasses } from "../source/components/layer.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { keyForShare } from "./source-classes.ts";

// The classes of the part, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/empty.tsx", import.meta.url),
  "utf8",
);

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The classes of the first string of a part that holds a word, split at the spaces.
const classesWith = function classesWith(part: string, word: string) {
  const found = [...part.matchAll(/"([^"\n]+)"/g)]
    .map(([, text = ""]) => text)
    .find((text) => text.includes(word));
  assert.ok(found, `a string with ${word}`);
  return found.split(" ");
};

// The pixels a class of the unit of space draws, such as 48 for `py-12`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const empty = classesWith(partSource("Empty"), "flex-col");
const frame = classesWith(partSource("Empty"), "border-dashed");
const media = classesWith(partSource("EmptyMedia"), "rounded-control");
const title = classesWith(partSource("EmptyTitle"), "text-sub-heading");
const description = classesWith(partSource("EmptyDescription"), "max-w-96");
const actions = classesWith(partSource("EmptyContent"), "flex-wrap");

test("the measures hold the column: centered, 48 pixels above and below, 24 at its sides", () => {
  assert.equal(measures.unit, menuMeasures.unit);
  assert.ok(empty.includes("flex-col"));
  assert.ok(empty.includes("items-center"));
  assert.ok(empty.includes("text-center"));
  assert.equal(pixelsOf(empty, "py"), measures.room.vertical);
  assert.equal(pixelsOf(empty, "px"), measures.room.horizontal);
  assert.ok(empty.includes("w-full"));
  assert.ok(empty.includes("min-w-0"));
});

test("every room is a multiple of the unit of space", () => {
  for (const value of [
    measures.room.vertical,
    measures.room.horizontal,
    measures.gaps.tile,
    measures.gaps.title,
    measures.gaps.actions,
    measures.actions,
    measures.actionRows,
    measures.tile,
    measures.mark,
  ]) {
    assert.equal(value % measures.unit, 0, String(value));
  }
});

test("there is no frame by default, and the outline is a dashed hairline in the quiet line with the corner of a control", () => {
  assert.ok(!empty.some((name) => /^(?:border|bg-|rounded)/.test(name)));
  assert.ok(frame.includes("border"));
  assert.ok(frame.includes("border-dashed"));
  assert.ok(frame.includes("border-line"));
  assert.ok(frame.includes("rounded-control"));
  assert.equal(measures.line, 1);
  assert.ok(!frame.includes("border-strong-line"));
  assert.match(partSource("Empty"), /variant = "default"/);
  assert.match(partSource("Empty"), /variant === "outline"/);
});

test("the words and the actions share one column, at most 384 pixels wide", () => {
  for (const classes of [title, description, actions]) {
    assert.equal(pixelsOf(classes, "max-w"), measures.words);
    // One column for the three, so they share one box and one edge.
    assert.ok(classes.includes("w-full"));
  }
});

test("the rooms: 24 under the tile, 8 above the description, 24 above the actions", () => {
  assert.equal(pixelsOf(media, "mb"), measures.gaps.tile);
  assert.equal(pixelsOf(description, "mt"), measures.gaps.title);
  assert.equal(pixelsOf(actions, "mt"), measures.gaps.actions);
  assert.equal(pixelsOf(actions, "gap-x"), measures.actions);
  assert.equal(pixelsOf(actions, "gap-y"), measures.actionRows);
});

test("the mark stands in a square tile of 48 with the corner of a control, a line, a field and a mark in its ink", () => {
  assert.equal(pixelsOf(media, "size"), measures.tile);
  assert.ok(
    media.includes(`[&_svg:not([class*='size-'])]:size-${measures.mark / 4}`),
  );
  assert.equal(measures.mark * 2, measures.tile);
  assert.ok(media.includes("rounded-control"));
  assert.ok(media.includes("border"));
  assert.ok(media.includes("border-(color:--empty-ink)"));
  assert.ok(
    media.includes(`bg-(color:--empty-ink)/${keyForShare(measures.wash)}`),
  );
  assert.ok(media.includes("text-(color:--empty-ink)"));
  assert.ok(!media.includes("text-muted-ink"));
  // The field is the share the Avatar takes, so the three parts are one family.
  assert.equal(measures.wash, avatarMeasures.wash);
  assert.match(partSource("EmptyMedia"), /aria-hidden="true"/);
});

test("the tile takes the four brand colors of the Avatar and the Item, under their names, Electric Blue by default", () => {
  const brands = [
    "deep-tech-purple",
    "electric-blue",
    "digital-pink",
    "innovation-yellow",
  ];
  assert.equal(brands.length, measures.colors);
  for (const brand of brands) {
    const role = `[--empty-ink:var(--role-${brand}-ink)]`;
    assert.match(
      source,
      new RegExp(`"${brand}":\\s*"${role.replace(/[[\]()]/g, "\\$&")}[ "]`),
      brand,
    );
  }
  assert.match(partSource("EmptyMedia"), /color = "electric-blue"/);
  assert.match(partSource("EmptyMedia"), /tileColors\[color\]/);
});

test("the title is a real heading in the sub-heading style, third by default, and the caller can change it", () => {
  assert.equal(measures.level, 3);
  assert.ok(title.includes("text-sub-heading"));
  assert.ok(title.includes("text-ink"));
  assert.match(source, /\{ 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" \}/);
  assert.match(
    partSource("EmptyTitle"),
    new RegExp(`level = ${measures.level},`),
  );
  assert.match(partSource("EmptyTitle"), /<Heading\b/);
});

test("the description is a real paragraph in the body style in the muted ink", () => {
  assert.match(partSource("EmptyDescription"), /<p\b/);
  // The style is the one the layers share for the words under a title.
  assert.match(partSource("EmptyDescription"), /layerClasses\.description/);
  const shared = layerClasses.description.split(" ");
  assert.ok(shared.includes("text-body"));
  assert.ok(shared.includes("text-muted-ink"));
});

test("the actions stand in a row that wraps, centered", () => {
  assert.ok(actions.includes("flex"));
  assert.ok(actions.includes("flex-wrap"));
  assert.ok(actions.includes("justify-center"));
});

test("a place that appears after a search is a status, and one that is there at load is not", () => {
  const part = partSource("Empty");
  assert.match(part, /isLive = false/);
  assert.match(part, /role=\{isLive \? "status" : undefined\}/);
});

test("the letters reach their contrast on the ground, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground");
    const ink = resolveColor(document, "role.ink");
    const muted = resolveColor(document, "role.muted-ink");
    // The title and the description are letters, which reach AA.
    assert.ok(contrastRatio(ink.hex, ground.hex) >= 4.5, `${theme} title`);
    assert.ok(contrastRatio(muted.hex, ground.hex) >= 4.5, `${theme} words`);
  }
});

test("the mark of a tile reaches three to one on its field, in each color and theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground");
    for (const brand of [
      "deep-tech-purple",
      "electric-blue",
      "digital-pink",
      "innovation-yellow",
    ]) {
      const ink = resolveColor(document, `role.${brand}-ink`);
      // Every tile draws its ink on a wash of that ink, and its line in the ink, which
      // reaches the ground too. In the light theme the ink of Innovation Yellow is its amber.
      const field = mixOnto(ink.hex, ground.hex, measures.wash / 100);
      assert.ok(contrastRatio(ink.hex, field) >= 3, `${theme} ${brand} mark`);
      assert.ok(contrastRatio(ink.hex, ground.hex) >= 3, `${theme} ${brand}`);
    }
  }
});

test("Innovation Yellow is drawn as the other colors are: its ink alone, with no exception of its own", () => {
  const [, yellow = ""] = /"innovation-yellow":\s*"([^"]+)"/.exec(source) ?? [];
  assert.equal(yellow.split(" ").length, 1);
  assert.match(
    yellow,
    /^\[--[a-z]+-ink:var\(--role-innovation-yellow-ink\)\]$/,
  );
  assert.doesNotMatch(source, /light:(?:bg|border|text)-innovation-yellow/);
});

test("the part is plain markup: no motion, no shadow, no ring and no size", () => {
  assert.doesNotMatch(source, /transition|duration-|animate/);
  assert.doesNotMatch(source, /shadow|ring-/);
  assert.doesNotMatch(source, /\bsize\b(?!-)/);
  assert.doesNotMatch(source, /Header|bg-muted|empty-icon/);
});

test("the measures count the exported parts, each with a type of its props and a data-slot", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.equal(parts.length, measures.parts);
  for (const name of parts) {
    assert.match(source, new RegExp(`^export type ${name}Props\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\b${name}Props\\b`), name);
    assert.match(partSource(name), /data-slot="empty/, name);
  }
});
