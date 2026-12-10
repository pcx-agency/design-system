import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { themeCss } from "../source/outputs.ts";
import { statusWash } from "../source/statuses.ts";
import { strengths } from "../source/strengths.ts";

const folder = new URL("../source/components/", import.meta.url);

// The parts of a list keep their own washes for now: another change takes their rows and their
// panel to one shared place.
const listParts = new Set([
  "combo-box.tsx",
  "command.tsx",
  "context-menu.tsx",
  "layer.ts",
  "menu-bar.tsx",
  "menu.tsx",
  "navigation-menu.tsx",
  "select.tsx",
]);

test("the theme names every strength after the slash of a color utility", () => {
  const css = themeCss();
  for (const [key, strength] of Object.entries(strengths)) {
    assert.ok(css.includes(`--opacity-${key}: ${strength.percent}%;`), key);
  }
});

test("the field behind a status is the quiet strength", () => {
  assert.equal(statusWash, strengths.quiet.percent / 100);
});

test("no part writes the number of a named strength after the slash of a color", () => {
  const numbers = Object.values(strengths).map((strength) => strength.percent);
  const typed = new RegExp(
    `(?:bg|border|text|outline)-(?:\\([^)\\s]*\\)|[a-z][a-z-]*)/(?:${numbers.join("|")})(?![\\w.])|_(?:${numbers.join("|")})%`,
    "g",
  );
  const breaches = readdirSync(folder)
    .filter((name) => /\.tsx?$/.test(name) && !name.endsWith("-measures.ts"))
    .filter((name) => !listParts.has(name))
    .flatMap((name) =>
      [
        ...readFileSync(new URL(name, folder), "utf8")
          .replace(/^\s*\/\/.*$/gm, "")
          .matchAll(typed),
      ].map((match) => `${name}: ${match[0]}`),
    );
  assert.deepEqual(breaches, []);
});
