import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { queryFor, upToOf } from "../source/components/window-widths.ts";

const source = readFileSync(
  new URL("../source/components/window-width.ts", import.meta.url),
  "utf8",
);

// The code alone, with its comments cut away.
const code = source.replace(/^\s*\/\/.*$/gm, "");

const theme = readFileSync(
  new URL("../generated/theme.css", import.meta.url),
  "utf8",
);

test("a width is read from the layout tokens, and the side past it is where its classes start", () => {
  for (const breakpoint of layout.breakpoints) {
    assert.equal(upToOf(breakpoint.key), breakpoint.upTo);
    const past = new RegExp(`--breakpoint-${breakpoint.key}: (\\d+)px;`).exec(
      theme,
    )?.[1];
    // Up to a width ends where past it starts, at the same number, so a window at a fraction
    // of a pixel between two whole widths is never on neither side.
    assert.equal(
      queryFor("up-to", breakpoint.key),
      `(width < ${String(past)}px)`,
      breakpoint.key,
    );
    assert.equal(
      queryFor("past", breakpoint.key),
      `(min-width: ${String(past)}px)`,
      breakpoint.key,
    );
  }
});

test("the server says no, and the module reads no window until React calls it", () => {
  assert.match(
    code,
    /const onServer = function onServer\(\): boolean \{\n\s+return false;/,
  );
  assert.match(code, /useSyncExternalStore\(subscribe, now, onServer\)/);
  const head = code.slice(0, code.indexOf("export const useIsWindow"));
  assert.doesNotMatch(head, /window\.|document\./);
  // The widths themselves hold no hook, so a measures file and a page on the server read them.
  const widths = readFileSync(
    new URL("../source/components/window-widths.ts", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(widths, /from "react"|use client/);
});

test("no part types a width of the window or reads the window's media itself", () => {
  const folder = new URL("../source/components/", import.meta.url);
  const names = [
    "date-picker.tsx",
    "date-picker-measures.ts",
    "side-bar.tsx",
  ] as const;
  for (const name of names) {
    const text = readFileSync(new URL(name, folder), "utf8").replace(
      /^\s*\/\/.*$/gm,
      "",
    );
    assert.doesNotMatch(
      text,
      /matchMedia|\b9[56]\d\b|(?:max|min)-width:/,
      name,
    );
  }
});
