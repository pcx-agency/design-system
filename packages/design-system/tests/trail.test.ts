import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio } from "../source/color-math.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { measuresForTrail as measures } from "../source/components/trail-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the trail, read from the source: a test can't run the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};
const source = read("trail.tsx");

// The classes of a named constant in the source, joined from its strings.
const classesOf = function classesOf(name: string) {
  const [, text = ""] =
    new RegExp(`const ${name} =([^;]*);`).exec(source) ?? [];
  return [...text.matchAll(/"([^"]*)"/g)]
    .flatMap(([, part = ""]) => part.split(" "))
    .filter(Boolean);
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The pixels a class of the unit of space draws, such as 5 units for `size-5`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in ${classes.join(" ")}`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const list = classesOf("classesForList");
const item = classesOf("classesForItem");
const link = classesOf("classesForLink");
const ellipsis = classesOf("classesForEllipsis");

test("the measures hold the trail: the gaps between steps and lines, the step and the dots", () => {
  assert.equal(pixelsOf(list, "gap-x"), measures.gap.across);
  assert.equal(pixelsOf(list, "gap-y"), measures.gap.down);
  assert.equal(pixelsOf(item, "gap"), measures.gap.across);
  assert.equal(pixelsOf(item, "min-h"), measures.step);
  assert.equal(pixelsOf(ellipsis, "size"), measures.step);
  assert.ok(
    ellipsis.includes(
      `[&_svg:not([class*='size-'])]:size-${measures.icon / measures.unit}`,
    ),
  );
});

test("a long trail wraps onto a second line, and never scrolls the page", () => {
  assert.ok(list.includes("flex-wrap"));
  assert.ok(list.includes("wrap-break-word"));
  assert.ok(!list.some((name) => name.includes("overflow")));
  assert.ok(list.includes("text-small"));
  assert.ok(list.includes("text-muted-ink"));
});

test("a link is muted and takes the ink under the pointer", () => {
  assert.ok(link.includes("hover:text-ink"));
  assert.ok(link.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(link.includes("motion-reduce:transition-none"));
});

test("a link reads the touch target and the focus outline from the button, and types neither", () => {
  const code = /const classesForLink =([^;]*);/.exec(source)?.[1] ?? "";
  assert.match(code, /buttonClasses\.touch\b/);
  assert.match(code, /buttonClasses\.focus\b/);
  for (const name of ["outline-focus", "pointer-coarse:after:min-h-11"]) {
    assert.ok(!source.includes(name), name);
  }
  assert.equal(measures.touch, 44);
});

test("on a touch screen the lines of a wrapped trail meet the unseen boxes without overlapping them", () => {
  assert.equal(pixelsOf(list, "pointer-coarse:gap-y"), measures.rowTouch);
  assert.ok(measures.step + measures.rowTouch >= measures.touch);
  // A step is shorter than the box, so a box reaches into the next line without the room.
  assert.ok(measures.step < measures.touch);
  assert.ok(measures.step + measures.gap.down < measures.touch);
});

test("the unit and the time are the menu's", () => {
  assert.equal(measures.unit, menuMeasures.unit);
  assert.equal(measures.motion, menuMeasures.motion);
});

test("the current page is the ink at the semi-bold weight, marked as the current page, and is not a link", () => {
  const page = classesOf("classesForPage");
  assert.deepEqual(page.toSorted(), ["font-semi-bold", "text-ink"]);
  const code = partSource("PageForTrail");
  assert.match(code, /aria-current="page"/);
  assert.match(code, /<span/);
  assert.doesNotMatch(code, /<a\b|href/);
});

test("the separator is a slash in the muted ink, hidden from screen readers, and stands inside an item", () => {
  const code = partSource("SeparatorForTrail");
  assert.match(code, /children = "\/"/);
  assert.match(code, /aria-hidden="true"/);
  assert.ok(classesOf("classesForSeparator").includes("text-muted-ink"));
});

test("the ellipsis has an unseen name, which a screen reader says", () => {
  const code = partSource("EllipsisForTrail");
  assert.match(code, /label = "More pages"/);
  assert.match(code, /<IconMore \/>/);
  assert.match(code, /className="sr-only"/);
  assert.doesNotMatch(code, /aria-hidden/);
});

test("the trail is a named nav with an ordered list, and the link is a real link", () => {
  const nav = partSource("Trail");
  assert.match(nav, /label = "Trail"/);
  assert.match(nav, /<nav[^>]*aria-label=\{label\}/);
  assert.match(partSource("ListForTrail"), /<ol\b/);
  assert.match(partSource("ItemForTrail"), /<li\b/);
  assert.match(partSource("AnchorForTrail"), /defaultTagName: "a"/);
});

test("no piece has a size prop, and every piece carries its slot", () => {
  assert.doesNotMatch(source, /\bsize\b\??:/);
  for (const slot of [
    "trail",
    "trail-list",
    "trail-item",
    "trail-link",
    "trail-page",
    "trail-separator",
    "trail-ellipsis",
  ]) {
    assert.ok(source.includes(`"${slot}"`), slot);
  }
});

test("the measures count the exported parts", () => {
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
});

test("the letters of a link reach AA at rest and under the pointer, in each theme, on the ground", () => {
  assert.ok(themes.length > 0);
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const muted = resolveColor(document, "role.muted-ink").hex;
    const ink = resolveColor(document, "role.ink").hex;
    assert.ok(contrastRatio(muted, ground) >= 4.5, `${theme} link`);
    assert.ok(
      contrastRatio(ink, ground) >= 4.5,
      `${theme} link under the pointer`,
    );
    assert.ok(contrastRatio(ink, ground) >= 4.5, `${theme} current page`);
  }
});
