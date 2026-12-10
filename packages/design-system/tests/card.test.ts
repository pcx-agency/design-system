import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio } from "../source/color-math.ts";
import { measuresForCard as measures } from "../source/components/card-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the part, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/card.tsx", import.meta.url),
  "utf8",
);

// The code, with its comments cut away, so a note about a rule is not a breach of it.
const code = source.replace(/^\s*\/\/.*$/gm, "");

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The classes of the first string in a part that holds a class, by a word it must contain.
const classesWith = function classesWith(part: string, word: string) {
  const found = [...part.matchAll(/"([^"\n]+)"/g)]
    .map(([, text = ""]) => text)
    .find((text) => text.includes(word));
  assert.ok(found, `a string with ${word}`);
  return found.split(" ");
};

// The pixels a class of the unit of space draws, such as 24 for `p-6`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const card = classesWith(partSource("Card"), "rounded-control");
const header = classesWith(partSource("HeaderForCard"), "flex");
const title = classesWith(partSource("TitleForCard"), "text-sub-heading");
const description = classesWith(partSource("DescriptionForCard"), "text-small");
const action = classesWith(partSource("ActionForCard"), "shrink-0");
const content = classesWith(partSource("ContentForCard"), "text-body");
const footer = classesWith(partSource("FooterForCard"), "justify-end");
const link = classesWith(partSource("AnchorForCard"), "after:absolute");
const group = classesWith(partSource("GroupForCard"), "border-line");

test("the card is a hairline in the quiet line, the corner of a control, 24 pixels of room and 16 between its blocks", () => {
  for (const name of ["border", "border-line", "rounded-control", "text-ink"]) {
    assert.ok(card.includes(name), name);
  }
  assert.equal(measures.line, 1);
  assert.equal(pixelsOf(card, "p"), measures.padding);
  assert.equal(pixelsOf(card, "gap"), measures.gap);
  assert.equal(measures.padding % measures.unit, 0);
  assert.equal(measures.gap % measures.unit, 0);
  // Never the frame color, and no fill: the card stands on the ground of the page.
  assert.ok(!card.includes("border-strong-line"));
  assert.ok(!card.some((name) => /(?:^|:)bg-/.test(name)));
  assert.ok(card.includes("flex") && card.includes("flex-col"));
});

test("no part of the card has a fill, a shadow, a ring, a blend, a mask or a motion", () => {
  assert.doesNotMatch(code, /shadow|ring-|blend|mask|backdrop|transition/);
  assert.doesNotMatch(code, /(?:^|[\s"'`:])bg-[a-z]/m);
  assert.doesNotMatch(code, /overflow-hidden|overflow-clip/);
});

test("the line takes the strong line color while the pointer is over a link of the card", () => {
  // The unseen box draws a hairline over the line of the card, so a card of a group, which has
  // no line of its own, shows its whole frame too. The focus outline wins over it.
  for (const name of [
    "hover:after:outline",
    "hover:after:-outline-offset-1",
    "hover:after:outline-strong-line",
    "focus-visible:after:outline-focus",
  ]) {
    assert.ok(link.includes(name), name);
  }
  assert.match(partSource("AnchorForCard"), /slot: "card-link"/);
});

test("other links and buttons of a linked card stay above the unseen box of the link", () => {
  const other = "[&_:is(a,button):not([data-slot=card-link])]";
  assert.ok(card.includes(`${other}:relative`));
  assert.ok(card.includes(`${other}:z-10`));
  // The card is the frame of the unseen box, and the link is not positioned itself.
  assert.ok(card.includes("relative"));
  assert.ok(!link.includes("relative"));
});

test("the header lets the title take the room the action leaves, and the words stand under both", () => {
  assert.ok(header.includes("flex-wrap"));
  assert.equal(pixelsOf(header, "gap-x"), measures.actionGap);
  assert.equal(pixelsOf(header, "gap-y"), measures.titleGap);
  assert.ok(title.includes("min-w-0") && title.includes("flex-1"));
  assert.ok(description.includes("w-full"));
});

test("the title is a real heading in the sub-heading style, third by default, and the caller can change it", () => {
  assert.equal(measures.level, 3);
  assert.match(source, /\{ 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" \}/);
  assert.match(partSource("TitleForCard"), /level = 3,/);
  assert.match(partSource("TitleForCard"), /<Heading\b/);
  assert.ok(title.includes("text-ink"));
});

test("the description is a paragraph in the small style in the muted ink", () => {
  assert.match(partSource("DescriptionForCard"), /<p\b/);
  assert.ok(description.includes("text-small"));
  assert.ok(description.includes("text-muted-ink"));
});

test("the action is as tall as the first line of the title and centers its button on it", () => {
  assert.equal(pixelsOf(action, "h"), measures.titleLine);
  assert.equal(measures.titleLine, 24);
  assert.ok(action.includes("items-center"));
});

test("the content is the body style in the ink", () => {
  assert.ok(content.includes("text-ink"));
});

test("the footer has no fill and no line, and the main action stands last, at the end", () => {
  assert.ok(footer.includes("justify-end"));
  assert.ok(footer.includes("mt-auto"));
  assert.equal(pixelsOf(footer, "gap-x"), measures.footerGap);
  assert.equal(pixelsOf(footer, "gap-y"), measures.footerRows);
  assert.ok(!footer.some((name) => /bg-|border|divide|outline/.test(name)));
});

test("the link is a real link whose unseen box covers the card, never a press handler on a div", () => {
  assert.match(partSource("AnchorForCard"), /defaultTagName: "a"/);
  assert.doesNotMatch(code, /onClick|onKeyDown|role="link"/);
  // The box reaches over the line of the card too, so a press on the line follows the link.
  assert.ok(link.includes("after:absolute"));
  assert.ok(link.includes("after:-inset-px"));
  assert.equal(measures.line, 1);
});

test("the focus outline of the button stands around the whole card, and the link itself draws none", () => {
  assert.ok(link.includes("outline-none"));
  assert.ok(link.includes("outline-focus"));
  assert.ok(link.includes("after:outline-focus"));
  assert.ok(
    link.includes("focus-visible:after:outline-(length:--line-strong)"),
  );
  assert.ok(link.includes("focus-visible:after:outline-offset-focus"));
  assert.ok(link.includes("after:rounded-control"));
});

test("the unseen box is at least 44 pixels each way on a touch screen", () => {
  assert.ok(link.includes("pointer-coarse:after:min-h-11"));
  assert.ok(link.includes("pointer-coarse:after:min-w-11"));
});

test("a group is one frame with one hairline between two neighbors, and its cards have no frame", () => {
  for (const name of [
    "border",
    "border-line",
    "rounded-control",
    "*:rounded-none",
    "*:border-0",
    "*:not-first:border-t",
  ]) {
    assert.ok(group.includes(name), name);
  }
  // Cards stand stacked below the tablet width, so the group is one column there.
  assert.ok(group.includes("grid-cols-1"));
});

test("a group puts two or four cards side by side, with its lines between", () => {
  assert.deepEqual(measures.columns, { least: 2, most: 4 });
  assert.match(source, /type PropsForGroupForCard|PropsForGroupForCard =/);
  assert.match(partSource("GroupForCard"), /columns = 2,/);
  for (const count of [measures.columns.least, measures.columns.most]) {
    const entry =
      new RegExp(`${count}: "([^"]+)"`).exec(
        source.slice(source.indexOf("const groupColumns")),
      )?.[1] ?? "";
    const names = entry.split(" ");
    // From the tablet width two stand side by side: the first row has no line above it, and
    // the second card of a row has a line before it.
    assert.ok(names.includes("tablet:grid-cols-2"), `${count}`);
    assert.ok(names.includes("tablet:*:nth-[-n+2]:border-t-0"));
    assert.ok(names.includes("tablet:*:nth-[2n]:border-s"));
  }
  // Four stand side by side from the wide width, with a line before every card that does not
  // start a row.
  const four =
    /4: "([^"]+)"/.exec(
      source.slice(source.indexOf("const groupColumns")),
    )?.[1] ?? "";
  for (const name of [
    "wide:grid-cols-4",
    "wide:*:nth-[-n+4]:border-t-0",
    "wide:*:border-s",
    "wide:*:nth-[4n+1]:border-s-0",
  ]) {
    assert.ok(four.split(" ").includes(name), name);
  }
});

test("nothing in the card selects what Radix or Vaul wrote, and no size or ring remains from ShadCN", () => {
  assert.doesNotMatch(code, /data-\[state=|group\/card|--card-spacing/);
  assert.doesNotMatch(code, /\bsize\b(?!-)/);
  assert.doesNotMatch(code, /\bdata-size\b/);
});

// The words of a card stand on the ground of the page, so the letters are held to 4.5 to one.
// The lines are not measured: the strong line is a frame line, found by its place and never by
// its strength, and the card says everything in words.
test("the ink and the muted ink read on the ground at 4.5 to one, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    for (const role of ["ink", "muted-ink"]) {
      const letters = resolveColor(document, `role.${role}`).hex;
      const ratio = contrastRatio(letters, ground);
      assert.ok(ratio >= 4.5, `${theme} ${role}: ${ratio.toFixed(2)}`);
    }
  }
});

test("the measures count the exported parts, each with a type of its props and a data-slot", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.equal(parts.length, measures.parts);
  for (const name of parts) {
    assert.match(source, new RegExp(`^export type PropsFor${name}\\b`, "m"));
    assert.match(partSource(name), new RegExp(`\\bPropsFor${name}\\b`), name);
    assert.match(partSource(name), /(?:data-slot=|slot: )"card/, name);
  }
});

test("the part has no motion, so reduced motion has nothing to answer", () => {
  assert.doesNotMatch(code, /transition|animate|duration|translate/);
});
