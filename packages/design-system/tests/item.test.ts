import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { avatarMeasures } from "../source/components/avatar-measures.ts";
import { itemMeasures as measures } from "../source/components/item-measures.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { keyForShare } from "./source-classes.ts";

// The classes of the item, read from its source: a test can't run the component itself. Its
// classes stand in a file of their own, which a server can call, and are read first.
const itemClasses = readFileSync(
  new URL("../source/components/item-classes.ts", import.meta.url),
  "utf8",
);
const source = `${itemClasses}\n${readFileSync(
  new URL("../source/components/item.tsx", import.meta.url),
  "utf8",
)}`;
const avatarSource = readFileSync(
  new URL("../source/components/avatar.tsx", import.meta.url),
  "utf8",
);

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The classes of the first string of a part that holds a word, split at the spaces. A string
// written with a backtick counts too, with the classes it takes from a constant.
const classesWith = function classesWith(part: string, word: string) {
  const found = [...part.matchAll(/["`]([^"`\n]+)["`]/g)]
    .map(([, text = ""]) => text)
    .find((text) => text.includes(word));
  assert.ok(found, `a string with ${word}`);
  return found
    .replace("${besideWords}", besideWords.join(" "))
    .split(" ")
    .filter(Boolean);
};

// The classes that put what stands beside the words at the top of the row.
const besideWords = (/const besideWords =\s*"([^"]+)"/.exec(source)?.[1] ?? "")
  .split(" ")
  .filter(Boolean);

// The pixels a class of the unit of space draws, such as 72 for `min-h-18`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const item = classesWith(partSource("Item"), "group/item");
const media = classesWith(source, "shrink-0 items-center justify-center");
const mark = classesWith(source, "w-10 text-muted-ink");
const tile = classesWith(source, "rounded-control border");
const picture = classesWith(source, "overflow-hidden");
const content = classesWith(partSource("ItemContent"), "flex-1");
const title = classesWith(partSource("ItemTitle"), "text-body");
const description = classesWith(partSource("ItemDescription"), "text-small");
const value = classesWith(partSource("ItemValue"), "tabular-nums");
const actions = classesWith(partSource("ItemActions"), "z-10");
const link = classesWith(partSource("ItemLink"), "after:");

test("the measures hold the row: 72 pixels at least, 16 above and below, 16 between its parts", () => {
  assert.equal(measures.unit, menuMeasures.unit);
  assert.equal(pixelsOf(item, "min-h"), measures.row.height);
  assert.equal(pixelsOf(item, "py"), measures.row.padding);
  assert.equal(pixelsOf(item, "gap"), measures.row.gap);
  assert.ok(item.includes("w-full"));
  assert.ok(item.includes("items-center"));
  // The media and the two lines of words, with the room above and below them.
  assert.equal(
    measures.row.height,
    measures.media.height + 2 * measures.row.padding,
  );
  // Every height and room is a multiple of the unit of space.
  for (const number of [
    measures.row.height,
    measures.row.padding,
    measures.row.gap,
    measures.lines.height,
    measures.lines.gap,
    measures.media.height,
    measures.media.mark,
    measures.media.tile,
    measures.media.picture,
    measures.chevron,
    measures.actions,
    measures.reach,
    measures.lineRoom,
  ]) {
    assert.equal(number % measures.unit, 0, String(number));
  }
});

test("the row has no box, no fill and no variant", () => {
  assert.ok(!item.some((name) => /^(?:border|bg-|rounded)/.test(name)));
  assert.doesNotMatch(partSource("Item"), /variant/);
  assert.doesNotMatch(source, /outline"/);
});

test("an item is a list item inside a group and a div outside it", () => {
  const part = partSource("Item");
  assert.match(part, /useContext\(InGroup\)/);
  assert.match(part, /isInGroup \? "li" : "div"/);
  const group = partSource("ItemGroup");
  assert.match(group, /<ul\b/);
  assert.match(group, /role="list"/);
  assert.match(group, /<InGroup value=\{true\}>/);
});

test("the group divides its items by the dashed hairline, with none above the first or below the last", () => {
  const group = classesWith(partSource("ItemGroup"), "dash-between");
  assert.ok(group.includes("dash-between"));
  assert.ok(group.includes("flex-col"));
  assert.doesNotMatch(source, /divide-/);
});

test("the title is 16 pixels at the semi-bold weight on a line of 20, the description 14 on 20, with no room between", () => {
  assert.ok(title.includes("text-body"));
  assert.ok(title.includes("font-semi-bold"));
  assert.ok(title.includes("text-ink"));
  assert.equal(pixelsOf(title, "leading"), measures.lines.height);
  assert.ok(description.includes("text-small"));
  assert.ok(description.includes("text-muted-ink"));
  assert.ok(!description.some((name) => name.startsWith("font-")));
  // The small style is 14 on 20 already, so the description sets no line of its own.
  assert.ok(!description.some((name) => name.startsWith("leading-")));
  assert.equal(measures.lines.title, 16);
  assert.equal(measures.lines.description, 14);
  assert.equal(measures.lines.gap, 0);
  assert.ok(!content.some((name) => /^(?:gap|space-y)-/.test(name)));
  const part = partSource("ItemTitle");
  assert.match(source, /\{ 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" \}/);
  assert.match(part, /level === undefined \? "p" : headings\[level\]/);
});

test("the words take the room that is left and wrap, with no clamp", () => {
  assert.ok(content.includes("flex-1"));
  assert.ok(content.includes("min-w-0"));
  assert.ok(content.includes("wrap-break-word"));
  assert.doesNotMatch(source, /line-clamp|truncate|text-ellipsis/);
});

test("every kind of media is as tall as the two lines of words, and stands at the top of the row beside them", () => {
  // Two lines of 20 pixels with no room between are the 40 pixels of the media, so with a title
  // and a description the middle of the media is the middle of the words. Where the description
  // wraps, the media stays beside the first two lines, at the top of the row.
  assert.equal(
    measures.media.height,
    2 * measures.lines.height + measures.lines.gap,
  );
  assert.equal(pixelsOf(media, "h"), measures.media.height);
  assert.ok(media.includes("shrink-0"));
  assert.ok(media.includes("items-center"));
  assert.deepEqual(besideWords, [
    "group-has-data-[slot=item-description]/item:self-start",
  ]);
  for (const name of besideWords) {
    assert.ok(media.includes(name));
    assert.ok(value.includes(name));
    assert.ok(actions.includes(name));
  }
  // The end is a band of 40 pixels too, so its middle is the middle of the media and the words.
  assert.equal(pixelsOf(value, "h"), measures.media.height);
  assert.equal(pixelsOf(actions, "h"), measures.media.height);
  // An Avatar of the default size fills the box of a mark.
  assert.equal(avatarMeasures.heights.default, measures.media.height);
});

test("a mark is 20 pixels in the muted ink, in a box of 40, with no fill and no line", () => {
  assert.ok(
    media.includes(
      `[&_svg:not([class*='size-'])]:size-${measures.media.mark / measures.unit}`,
    ),
  );
  assert.equal(pixelsOf(mark, "w"), measures.media.height);
  assert.ok(mark.includes("text-muted-ink"));
  assert.ok(!mark.some((name) => /^(?:bg-|border|rounded)/.test(name)));
});

test("a tile is a square of 40 with the corner of a control, a line, a field and a mark in its ink", () => {
  assert.equal(pixelsOf(tile, "w"), measures.media.tile);
  assert.equal(measures.media.tile, measures.media.height);
  assert.ok(tile.includes("rounded-control"));
  assert.ok(tile.includes("border"));
  assert.ok(tile.includes("border-(color:--item-ink)"));
  assert.ok(
    tile.includes(`bg-(color:--item-ink)/${keyForShare(measures.media.wash)}`),
  );
  assert.ok(tile.includes("text-(color:--item-ink)"));
  // The field is the share the Avatar takes, so the two parts are one family.
  assert.equal(measures.media.wash, avatarMeasures.wash);
});

test("a tile takes the four brand colors of the Avatar, under their names, Electric Blue by default", () => {
  const brands = [
    "deep-tech-purple",
    "electric-blue",
    "digital-pink",
    "innovation-yellow",
  ];
  for (const brand of brands) {
    const role = `[--item-ink:var(--role-${brand}-ink)]`;
    assert.match(
      source,
      new RegExp(`"${brand}":\\s*"${role.replace(/[[\]()]/g, "\\$&")}[ "]`),
      brand,
    );
    assert.ok(avatarSource.includes(`var(--role-${brand}-ink)`), brand);
  }
  assert.match(partSource("ItemMedia"), /color \?\? "electric-blue"/);
  // A mark and a picture take no color.
  assert.match(partSource("ItemMedia"), /variant === "tile" \?/);
});

test("a picture is a frame of 64 by 40 with the inner corner, which clips what stands in it", () => {
  assert.equal(pixelsOf(picture, "w"), measures.media.picture);
  assert.ok(picture.includes("overflow-hidden"));
  assert.ok(picture.includes("rounded-control-in-1"));
  assert.ok(!picture.includes("border"));
});

test("a value is the small style in the muted ink, with figures of one width, under the box of a link", () => {
  assert.ok(value.includes("text-small"));
  assert.ok(value.includes("text-muted-ink"));
  assert.ok(value.includes("tabular-nums"));
  assert.ok(value.includes("whitespace-nowrap"));
  assert.equal(pixelsOf(value, "gap"), measures.actions);
  // A press on the value opens the row, so the value never stands above the box.
  assert.ok(!value.some((name) => /^(?:relative|z-)/.test(name)));
  // An icon in the value, such as the chevron, is the chevron's size where it sets none, and is
  // never squeezed, as in the other slots that hold an icon.
  assert.ok(value.includes("[&_svg]:shrink-0"));
  assert.ok(
    value.includes(
      `[&_svg:not([class*='size-'])]:size-${measures.chevron / measures.unit}`,
    ),
  );
  assert.equal(measures.chevron, 16);
});

test("the actions stand above the box of the link, 8 pixels apart", () => {
  assert.ok(actions.includes("relative"));
  assert.ok(actions.includes("z-10"));
  assert.ok(actions.includes("shrink-0"));
  assert.equal(pixelsOf(actions, "gap"), measures.actions);
  // The item is the frame of the box, and its own stack, so z-10 never climbs over a layer.
  assert.ok(item.includes("relative"));
  assert.ok(item.includes("isolate"));
});

test("the link is real, and its unseen box covers the row from 12 pixels past it, 4 clear of the lines", () => {
  const part = partSource("ItemLink");
  assert.match(part, /defaultTagName: "a"/);
  assert.ok(link.includes(`after:-inset-x-${measures.reach / measures.unit}`));
  assert.ok(
    link.includes(`after:inset-y-${measures.lineRoom / measures.unit}`),
  );
  // The room around what the row holds is the same on all four sides.
  assert.equal(measures.row.padding - measures.lineRoom, measures.reach);
  assert.ok(link.includes("after:rounded-control"));
  // The link is not a frame, so the box is the size of the row and not of the words.
  assert.ok(!link.includes("relative"));
  assert.ok(!link.includes("absolute"));
  assert.doesNotMatch(source, /onClick|role="button"/);
});

test("the link is a plain link by default, and a link of a router through `render`", () => {
  // Hard-wired to a plain link, a press on a linked row of a Next app loaded the whole page.
  const part = partSource("ItemLink");
  assert.match(
    source,
    /^export type PropsForItemLink = ClassNamed<useRender\.ComponentProps<"a">>;$/m,
  );
  assert.match(
    part,
    /return useRender\(\{\n\s+defaultTagName: "a",\n\s+render,/,
  );
  assert.match(part, /state: \{ slot: "item-link" \}/);
  assert.match(source, /`render=\{<NextLink href="\/color" \/>\}`/);
});

test("the box takes the wash of the ink under the pointer and moves only its color", () => {
  assert.equal(measures.wash, 10);
  assert.ok(link.includes(`hover:after:bg-ink/${keyForShare(measures.wash)}`));
  assert.ok(link.includes("after:transition-colors"));
  assert.ok(link.includes("after:duration-motion"));
  assert.equal(menuMeasures.motion, 140);
  assert.ok(link.includes("motion-reduce:after:transition-none"));
});

test("the focus outline of the button stands around the box and not around the words", () => {
  assert.ok(link.includes("outline-hidden"));
  assert.ok(link.includes("outline-focus"));
  assert.ok(link.includes("after:outline-focus"));
  assert.ok(
    link.includes("focus-visible:after:outline-(length:--line-strong)"),
  );
  assert.ok(!link.some((name) => name.startsWith("focus-visible:outline")));
});

test("a press on a touch screen takes 44 pixels at least, and the row is taller already", () => {
  assert.equal(measures.touch, 44);
  assert.ok(link.includes("pointer-coarse:after:min-h-11"));
  assert.ok(measures.row.height >= measures.touch);
});

test("the ink, the muted ink and the mark are readable at rest and under the wash, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground");
    const ink = resolveColor(document, "role.ink");
    const muted = resolveColor(document, "role.muted-ink");
    const wash = mixOnto(ink.hex, ground.hex, measures.wash / 100);
    for (const behind of [ground.hex, wash]) {
      assert.ok(contrastRatio(ink.hex, behind) >= 4.5, `${theme} ink`);
      assert.ok(contrastRatio(muted.hex, behind) >= 4.5, `${theme} muted`);
    }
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
      const field = mixOnto(ink.hex, ground.hex, measures.media.wash / 100);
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

test("the part has no size, no render prop but the link's, no shadow and no ring", () => {
  assert.doesNotMatch(source, /\bsize\b(?![-'])/);
  // Only the link takes `render`, for the link of a router.
  const others = source
    .replace(partSource("ItemLink"), "")
    .replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(others, /render=|render\?/);
  assert.doesNotMatch(source, /shadow|ring-/);
  assert.doesNotMatch(source, /Header|Footer|Separator/);
});

test("the measures count the exported parts, each with a type of its props and a data-slot", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.equal(parts.length, measures.parts);
  for (const name of parts) {
    // A name that ends in a long letter takes `PropsFor` before it.
    const type = /[dfhlkb]$/.test(name) ? `PropsFor${name}` : `${name}Props`;
    assert.match(source, new RegExp(`^export type ${type}\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\b${type}\\b`), name);
    assert.match(partSource(name), /data-slot="item|slot: "item-/, name);
  }
});
