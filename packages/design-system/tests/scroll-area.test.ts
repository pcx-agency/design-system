import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio } from "../source/color-math.ts";
import { buttonClasses } from "../source/components/button-classes.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { measuresForScroll as measures } from "../source/components/scroll-area-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the scroll area, read from the source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/scroll-area.tsx", import.meta.url),
  "utf8",
);

// A file of the installed Base UI scroll area, whose attributes and limits the classes name.
const baseUI = function baseUI(path: string) {
  return readFileSync(
    new URL(
      `../node_modules/@base-ui/react/scroll-area/${path}`,
      import.meta.url,
    ),
    "utf8",
  );
};

// The text of a named constant in the source, up to its semicolon.
const textOf = function textOf(name: string) {
  return new RegExp(`const ${name} =([^;]*);`).exec(source)?.[1] ?? "";
};

// The classes of a named constant in the source, joined from its strings.
const classesOf = function classesOf(name: string) {
  return [...textOf(name).matchAll(/"([^"]*)"/g)]
    .flatMap(([, part = ""]) => part.split(" "))
    .filter(Boolean);
};

// The pixels a class of the unit of space draws, such as 12 for `w-3`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(
      `^${prefix.replaceAll("[", "\\[").replaceAll("]", "\\]")}-[\\d.]+$`,
    ).test(name),
  );
  assert.ok(found, `a class ${prefix}- in ${classes.join(" ")}`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const bar = classesOf("classesForBar");
const thumb = classesOf("classesForThumb");

test("a bar is a lane of 12 pixels with the thumb held 4 pixels clear of the frame all round", () => {
  assert.equal(
    pixelsOf(bar, "data-[orientation=vertical]:w"),
    measures.bar.width,
  );
  assert.equal(
    pixelsOf(bar, "data-[orientation=horizontal]:h"),
    measures.bar.width,
  );
  // The room is the same on every side, so the thumb keeps clear of the round corner too, and
  // Base UI reads it as the room at the ends of the track.
  assert.equal(pixelsOf(bar, "p"), measures.bar.padding);
  assert.equal(
    measures.bar.width,
    measures.thumb.width + 2 * measures.bar.padding,
  );
  assert.equal(measures.bar.width % measures.unit, 0);
  assert.match(
    baseUI("scrollbar/ScrollAreaScrollbar.js"),
    /getOffset\)\(scrollbarEl, 'padding', axis\)/,
  );
});

test("the thumb is a line of 4 pixels with round ends, never shorter than Base UI's minimum", () => {
  assert.equal(
    pixelsOf(thumb, "data-[orientation=vertical]:w"),
    measures.thumb.width,
  );
  assert.equal(
    pixelsOf(thumb, "data-[orientation=horizontal]:h"),
    measures.thumb.width,
  );
  assert.ok(thumb.includes("rounded-pill"));
  assert.match(
    baseUI("constants.js"),
    new RegExp(`MIN_THUMB_SIZE = ${measures.thumb.minimum}\\b`),
  );
});

test("the thumb is Slate at rest and takes the ink under the pointer, dragged and scrolling", () => {
  for (const name of [
    "bg-field-line",
    "group-hover/bar:bg-ink",
    "group-active/bar:bg-ink",
    "data-scrolling:bg-ink",
  ]) {
    assert.ok(thumb.includes(name), name);
  }
  assert.ok(bar.includes("group/bar"));
  assert.ok(
    baseUI("thumb/ScrollAreaThumbDataAttributes.js").includes(
      "'data-scrolling'",
    ),
  );
});

test("the bar never hides and nothing fades at the edges", () => {
  assert.doesNotMatch(source, /data-hovering|opacity-0|mask|keepMounted/);
  assert.doesNotMatch(source, /data-(?:horizontal|vertical):/);
});

test("the classes read the attribute Base UI writes, data-orientation", () => {
  assert.ok(
    baseUI("scrollbar/ScrollAreaScrollbarDataAttributes.js").includes(
      "'data-orientation'",
    ),
  );
  assert.ok(source.includes("data-[orientation=vertical]:"));
  assert.ok(source.includes("data-[orientation=horizontal]:"));
});

test("the thumb changes color over the motion, and only appears with reduced motion", () => {
  assert.equal(measures.motion, menuMeasures.motion);
  assert.ok(thumb.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(thumb.includes("transition-colors"));
  assert.ok(thumb.includes("motion-reduce:transition-none"));
});

// The variant that waits for the focus of the viewport, a child of the root, and of nothing else.
const onViewportFocus =
  "has-[>[data-slot=scroll-area-viewport]:focus-visible]:";

test("the area is a window: one quiet line with the corner of a control, and room inside", () => {
  const area = classesOf("classesForArea");
  for (const name of ["rounded-control", "border", "border-line"]) {
    assert.ok(area.includes(name), name);
  }
  // The room inside is the room of a card, and it holds the lane of the bar with room to spare.
  assert.equal(pixelsOf(classesOf("classesForContent"), "p"), measures.room);
  assert.ok(measures.room >= 2 * measures.bar.width);
  assert.match(source, /className=\{classesForContent\}/);
});

test("the viewport is a named region, and the outline of the button stands around the frame", () => {
  assert.match(source, /role="region"/);
  assert.match(source, /aria-label=\{label\}/);
  const area = classesOf("classesForArea");
  // Every class of the button's outline, with its focus read from the viewport inside the root.
  for (const name of buttonClasses.focus.split(" ")) {
    const moved = name.replace("focus-visible:", onViewportFocus);
    assert.ok(area.includes(moved), moved);
  }
  assert.equal(measures.focusOffset, layout.focus.offset);
  assert.ok(
    buttonClasses.focus.includes(`focus-visible:${layout.focus.utility}`),
  );
  // Only the viewport moves the outline, never a link inside the content, which has its own.
  assert.doesNotMatch(source, /has-focus-visible:/);
  // The viewport draws no outline of its own, so the browser's never shows on the content.
  const viewport = classesOf("classesForViewport");
  assert.ok(viewport.includes("outline-none"));
  assert.ok(!viewport.some((name) => name.includes("focus-visible")));
});

test("Base UI makes the viewport a stop of the keyboard only while the content overflows", () => {
  assert.match(
    baseUI("viewport/ScrollAreaViewport.js"),
    /tabIndex: hiddenState\.x && hiddenState\.y \? -1 : 0/,
  );
  // The part sets no tab stop of its own on top of that.
  assert.doesNotMatch(source, /tabIndex/);
});

test("the area draws the root, the viewport, the content, the bars and the corner", () => {
  for (const name of [
    "Root",
    "Viewport",
    "Content",
    "Scrollbar",
    "Thumb",
    "Corner",
  ]) {
    assert.match(source, new RegExp(`<PrimitiveForScroll\\.${name}\\b`), name);
  }
  assert.match(source, /orientation === "horizontal" \? null/);
  assert.match(source, /orientation === "vertical" \? null/);
  assert.match(source, /orientation = "vertical"/);
});

test("the root takes the height from the caller, and the viewport fills it or stops at it", () => {
  const viewport = classesOf("classesForViewport");
  assert.ok(viewport.includes("size-full"));
  assert.ok(viewport.includes("max-h-[inherit]"));
  assert.ok(viewport.includes("rounded-[inherit]"));
  // The viewport takes the shape of the corner with its radius: with the radius alone, a
  // squircle frame cut what scrolled with a rounder corner.
  assert.ok(viewport.includes("[corner-shape:inherit]"));
  // The root takes the classes of the caller last, so a height or a width from outside wins.
  assert.match(source, /classNames\(classesForArea, className\)/);
});

test("the scroll area has no size prop, and every piece carries its slot", () => {
  assert.doesNotMatch(source, /\bsize\b\??:/);
  for (const slot of [
    "scroll-area",
    "scroll-area-viewport",
    "scroll-area-content",
    "scroll-area-bar",
    "scroll-area-thumb",
    "scroll-area-corner",
  ]) {
    assert.ok(source.includes(`data-slot="${slot}"`), slot);
  }
});

test("the measures count the exported parts, and the props of each", () => {
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
  assert.match(source, /^export type PropsForAreaForScroll\b/m);
  assert.match(source, /^export type PropsForBarForScroll\b/m);
});

test("the thumb reaches three to one against the ground at rest and under the pointer, in both themes", () => {
  assert.ok(themes.length > 0);
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const slate = resolveColor(document, "role.field-line").hex;
    const ink = resolveColor(document, "role.ink").hex;
    assert.ok(contrastRatio(slate, ground) >= 3, `${theme} at rest`);
    assert.ok(contrastRatio(ink, ground) >= 3, `${theme} under the pointer`);
  }
});
