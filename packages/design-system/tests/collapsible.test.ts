import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { collapsibleMeasures as measures } from "../source/components/collapsible-measures.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";

// The classes of the part, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/collapsible.tsx", import.meta.url),
  "utf8",
);

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

const panel = partSource("CollapsibleContent");

test("the measures hold the motion: the height moves over the time of every layer", () => {
  assert.equal(measures.motion, menuMeasures.motion);
  assert.match(panel, new RegExp(`${layout.durations.motion.utility}\\b`));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.match(panel, /transition-\[height\]/);
  assert.match(panel, /motion-reduce:transition-none/);
});

test("the measures hold the room a caller gives a field: 8 pixels, as the comment says", () => {
  assert.equal(measures.room, 2 * menuMeasures.unit);
  assert.match(source, new RegExp(`${measures.room} pixels of room`));
});

test("the variable and the attributes the classes wait for are the names Base UI sets", () => {
  const base = readFileSync(
    new URL(
      "../node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelCssVars.js",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(base, /'--collapsible-panel-height'/);
  const attributes = readFileSync(
    new URL(
      "../node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelDataAttributes.js",
      import.meta.url,
    ),
    "utf8",
  );
  // Both come from the shared transition names: data-starting-style and data-ending-style.
  assert.match(attributes, /exports\.startingStyle = /);
  assert.match(attributes, /exports\.endingStyle = /);
});

test("the height follows the variable of Base UI, and starts and ends at nothing", () => {
  assert.match(panel, /h-\(--collapsible-panel-height\)/);
  assert.match(panel, /data-starting-style:h-0/);
  assert.match(panel, /data-ending-style:h-0/);
});

test("only the height moves: no opacity, translate or other property", () => {
  assert.doesNotMatch(
    panel,
    /transition-(?:all|\[(?!height\])|opacity|transform)/,
  );
  assert.doesNotMatch(panel, /translate|opacity/);
});

test("the words of a closed panel stay in the page by default, and a prop turns that off", () => {
  assert.match(panel, /isWordsKept = true/);
  assert.match(panel, /keepMounted=\{isWordsKept\}/);
  assert.match(panel, /hiddenUntilFound=\{isWordsKept\}/);
});

test("the part has no look of its own: no color, no line, no size prop", () => {
  assert.doesNotMatch(source, /\b(?:bg|text|border|outline|rounded)-/);
  assert.doesNotMatch(source, /\bsize\b/);
});

test("the trigger is any element through render, and classes from outside win", () => {
  assert.match(partSource("CollapsibleTrigger"), /\.\.\.props/);
  assert.match(panel, /classNames\(/);
});

test("the measures count the exported parts, each with a type of its props and a data-slot", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.equal(parts.length, measures.parts);
  const slugs = ["collapsible", "collapsible-trigger", "collapsible-content"];
  for (const [index, name] of parts.entries()) {
    assert.match(source, new RegExp(`^export type ${name}Props\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\b${name}Props\\b`), name);
    assert.ok(partSource(name).includes(`data-slot="${slugs[index]}"`), name);
  }
});
