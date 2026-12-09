import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { spinnerMeasures as measures } from "../source/components/spinner-measures.ts";

// The classes and the drawing of the spinner, read from its source: a test can't run the
// component itself. Comments are cut away, so a note about a rule is not a breach.
const source = readFileSync(
  new URL("../source/components/spinner.tsx", import.meta.url),
  "utf8",
);
const code = source.replace(/^\s*\/\/.*$/gm, "");

// The classes of the spinner, from the constant that holds them.
const [, classText = ""] =
  /const spinnerClasses =\s*"([^"]+)"/.exec(code) ?? [];
const classes = classText.split(" ");

// The time of an animation of Tailwind, in milliseconds, from the theme it ships.
const themeSheet = readFileSync(
  new URL(import.meta.resolve("tailwindcss/theme.css")),
  "utf8",
);
const animationTime = function animationTime(name: string): number {
  const [, value = "", unit = ""] =
    new RegExp(`--animate-${name}: \\w+ ([\\d.]+)(m?s)`).exec(themeSheet) ?? [];
  return Number(value) * (unit === "s" ? 1000 : 1);
};

// The classes of the arc, which alone answers reduced motion with a pulse.
const [, arcText = ""] = /const classesForArc =\s*"([^"]+)"/.exec(code) ?? [];
const arcClasses = arcText.split(" ");

// The ring of a status mark, which the spinner ends where it ends: its radius and its line.
const iconSource = readFileSync(
  new URL("../source/components/icons.tsx", import.meta.url),
  "utf8",
);

test("the measures hold the size, the line and the drawing of the ring", () => {
  // The size is the drawing's own, so a size class of the caller or of a button sets it.
  assert.ok(!classes.some((name) => name.startsWith("size-")));
  assert.match(code, new RegExp(`width=\\{${measures.size}\\}`));
  assert.match(code, new RegExp(`height=\\{${measures.size}\\}`));
  assert.match(
    code,
    new RegExp(`viewBox="0 0 ${measures.size} ${measures.size}"`),
  );
  assert.match(code, new RegExp(`strokeWidth=\\{${measures.line}\\}`));
  assert.match(code, /strokeLinecap="round"/);
  assert.match(code, /stroke="currentColor"/);
  assert.match(code, /fill="none"/);
});

test("the line is heavier than the line of a mark, and the ring ends where a status mark ends", () => {
  const [, statusLine = ""] = /"strokeWidth": ([\d.]+)/.exec(iconSource) ?? [];
  assert.ok(
    measures.line > Number(statusLine),
    `${measures.line} > ${statusLine}`,
  );
  const [, statusRadius = ""] =
    /<circle cx="8" cy="8" r="([\d.]+)" \/>/.exec(iconSource) ?? [];
  assert.equal(
    measures.radius + measures.line / 2,
    Number(statusRadius) + Number(statusLine) / 2,
  );
});

test("the track is a full ring at a quarter of the strength of the words", () => {
  const middle = measures.size / 2;
  assert.match(
    code,
    new RegExp(
      `<circle cx=\\{${middle}\\} cy=\\{${middle}\\} r=\\{${measures.radius}\\} opacity=\\{${measures.track / 100}\\} />`,
    ),
  );
  assert.equal(measures.track, 25);
});

test("the arc draws a third of the circle, clockwise from the top, on the track", () => {
  const [, path = ""] = /<path[^>]* d="([^"]+)"/.exec(code) ?? [];
  const match =
    /^M([\d.]+) ([\d.]+)a([\d.]+) ([\d.]+) 0 0 1 ?(-?[\d.]+) ?(-?[\d.]+)$/.exec(
      path,
    );
  assert.ok(match, path);
  const [, startX, startY, radius, , moveX, moveY] = match.map(Number);
  const middle = measures.size / 2;
  assert.equal(radius, measures.radius);
  assert.equal(startX, middle);
  assert.equal(startY, middle - measures.radius);
  // The end of the arc, measured as an angle from the top, clockwise.
  const tipX = (moveX ?? 0) / measures.radius;
  const tipY = ((startY ?? 0) + (moveY ?? 0) - middle) / measures.radius;
  const angle = (Math.atan2(tipX, -tipY) * 180) / Math.PI;
  assert.ok(Math.abs(angle - measures.arc) < 0.1, String(angle));
  assert.ok(Math.abs(Math.hypot(tipX, tipY) - 1) < 0.001);
  // The ring and its line stay inside the box.
  assert.ok(measures.radius + measures.line / 2 <= middle);
});

test("the ring turns once each second, and stands still with reduced motion while the arc pulses", () => {
  assert.ok(classes.includes("animate-spin"));
  assert.equal(animationTime("spin"), measures.turn);
  assert.ok(classes.includes("motion-reduce:animate-none"));
  assert.deepEqual(arcClasses, ["motion-reduce:animate-pulse"]);
  // The pulse is slow: one rise and fall in twice the time of a turn, so it never flickers.
  assert.ok(animationTime("pulse") >= 2 * measures.turn);
  // Nothing else of the spinner moves, so reduced motion has one answer to keep.
  assert.deepEqual(
    [...classes, ...arcClasses]
      .filter((name) => /animate|transition/.test(name))
      .toSorted(),
    [
      "animate-spin",
      "motion-reduce:animate-none",
      "motion-reduce:animate-pulse",
    ],
  );
  assert.match(code, /<path className=\{classesForArc\}/);
});

test("the spinner takes the color of the words around it and types no color", () => {
  assert.doesNotMatch(code, /\btext-[a-z-]*ink\b|\bfill-|\bstroke-/);
  assert.doesNotMatch(code, /#[\da-fA-F]{3,8}\b|\b(?:rgb|hsl|oklch)a?\(/);
  assert.doesNotMatch(code, /lucide|react-icons|heroicons/);
});

test("the spinner is a named status, and an empty label hides it from a screen reader", () => {
  assert.match(code, /label = "Loading"/);
  assert.match(code, /const isNamed = label !== "";/);
  assert.match(code, /role=\{isNamed \? "status" : undefined\}/);
  assert.match(code, /aria-label=\{isNamed \? label : undefined\}/);
  assert.match(code, /aria-hidden=\{isNamed \? undefined : true\}/);
  // The caller can't set the role apart from the label.
  assert.match(code, /"children" \| "className" \| "role"/);
});

test("the measures count the exported parts, and the sizes of the page are steps of the unit", () => {
  assert.equal((code.match(/^export const /gm) ?? []).length, measures.parts);
  for (const size of Object.values(measures.sizes)) {
    assert.equal(size % measures.unit, 0, String(size));
  }
  assert.equal(measures.sizes.small, measures.size);
  assert.doesNotMatch(code, /^"use client";/m);
});
