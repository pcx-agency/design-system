import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

// In forced colors the browser paints every background in the ground of the system, so the
// stylesheet of the components gives each state drawn by a fill a color of the system there.
// This test reads that block as text. It holds that every piece it names still exists, that it
// changes nothing outside forced colors, and that each state the parts draw by a fill is in it.

const css = readFileSync(
  new URL("../source/components.css", import.meta.url),
  "utf8",
).replace(/\/\*[\s\S]*?\*\//g, "");

const folder = new URL("../source/components/", import.meta.url);
const sources = readdirSync(folder)
  .filter((name) => name.endsWith(".tsx"))
  .map((name) => readFileSync(new URL(name, folder), "utf8"))
  .join("\n");

const head = "@media (forced-colors: active)";

// The text inside the braces that open at `start`, matched to their closing brace.
const insideFrom = function insideFrom(text: string, start: number): string {
  const open = text.indexOf("{", start);
  let depth = 0;
  for (let index = open; index < text.length; index += 1) {
    if (text[index] === "{") depth += 1;
    if (text[index] === "}") depth -= 1;
    if (depth === 0) return text.slice(open + 1, index);
  }
  assert.fail(`no end to the block at ${String(start)}`);
};

// Every block for forced colors in the stylesheet, and the stylesheet without them.
const blocks: string[] = [];
let outside = css;
for (
  let start = css.indexOf(head);
  start !== -1;
  start = css.indexOf(head, start + 1)
) {
  const inside = insideFrom(css, start);
  blocks.push(inside);
  outside = outside.replace(inside, "");
}
const block = blocks.join("\n");

type Rule = { selectors: string[]; declarations: Map<string, string> };

// The rules of the block, each with its selectors and its declarations.
const rules: Rule[] = [...block.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(
  ([, selectors = "", body = ""]) => ({
    selectors: selectors
      .split(",")
      .map((selector) => selector.replace(/\s+/g, " ").trim()),
    declarations: new Map(
      body
        .split(";")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const colon = line.indexOf(":");
          return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
        }),
    ),
  }),
);

// The value a selector takes for a property, from the last rule that names both.
const valueOf = function valueOf(selector: string, property: string) {
  const found = rules
    .filter((rule) => rule.selectors.includes(selector))
    .map((rule) => rule.declarations.get(property))
    .filter((value) => value !== undefined);
  return found.at(-1);
};

const slotsIn = function slotsIn(text: string) {
  return [...text.matchAll(/\[data-slot="([\w-]+)"\]/g)].map(
    ([, name = ""]) => name,
  );
};

test("every piece the block names is a data-slot of a part, so a renamed one can't drop out", () => {
  const named = new Set(slotsIn(block));
  assert.ok(named.size > 40, `only ${String(named.size)} pieces named`);
  for (const name of named) {
    // A part sets its slot as an attribute, or as the slot of the state of `useRender`.
    const isSet =
      sources.includes(`data-slot="${name}"`) ||
      sources.includes(`slot: "${name}"`);
    assert.ok(isSet, `no part sets data-slot="${name}"`);
  }
});

test("nothing outside forced colors names a piece of a part, so no look changes elsewhere", () => {
  assert.deepEqual(slotsIn(outside), []);
  assert.doesNotMatch(outside, /forced-color-adjust/);
});

test("the block uses only the colors of the system", () => {
  const allowed = new Set([
    "Canvas",
    "CanvasText",
    "GrayText",
    "Highlight",
    "HighlightText",
  ]);
  for (const rule of rules) {
    for (const [property, value] of rule.declarations) {
      if (!/color|^background|^border|^outline/.test(property)) continue;
      if (/^(?:outline-offset|outline-style)$/.test(property)) continue;
      for (const word of value.split(/\s+/)) {
        if (/^(?:\d|var\(|solid|dashed|none)/.test(word)) continue;
        assert.ok(allowed.has(word), `${property}: ${value}`);
      }
    }
  }
});

test("each state drawn by a fill takes a color of the system", () => {
  const cases: [string, string, string][] = [
    ['[data-slot="switch-thumb"]', "background-color", "CanvasText"],
    ['[data-slot="switch"][data-checked]', "background-color", "Highlight"],
    [
      '[data-slot="radio-group-item"][data-checked]',
      "background-color",
      "Highlight",
    ],
    [
      '[data-slot="check"][data-indeterminate]',
      "background-color",
      "Highlight",
    ],
    ['[data-slot="toggle"][data-pressed]', "background-color", "Highlight"],
    [
      '[data-slot="toggle-group-item"][data-pressed]',
      "background-color",
      "Highlight",
    ],
    ['[data-slot="menu-radio-mark"] i', "background-color", "CanvasText"],
    [
      '[data-slot="side-bar-link"][aria-current="page"]',
      "background-color",
      "Highlight",
    ],
    [
      '[data-slot="pagination-link"][aria-current="page"]',
      "background-color",
      "Highlight",
    ],
    [
      '[data-slot="calendar-day"][data-look="chosen"] > button',
      "background-color",
      "Highlight",
    ],
    [
      '[data-slot="calendar-day"][data-today] > button::after',
      "background-color",
      "CanvasText",
    ],
    [
      '[data-slot="one-time-code-input"]:focus-visible',
      "background-color",
      "Highlight",
    ],
    [
      '[data-slot="table-row"][data-selected]',
      "outline",
      "2px solid Highlight",
    ],
    ['[data-slot="tabs-indicator"]', "outline", "1px solid Highlight"],
    ['[data-slot="progress-track"]', "outline", "1px solid CanvasText"],
    ['[data-slot="slider-track"]', "outline", "1px solid CanvasText"],
    ['[data-slot="progress-indicator"]', "background-color", "Highlight"],
    ['[data-slot="slider-range"]', "background-color", "Highlight"],
    ['[data-slot="scroll-area-thumb"]', "background-color", "CanvasText"],
    ['[data-slot="resizable-handle"]', "background-color", "CanvasText"],
    ['[data-slot="resizable-grip"]', "background-color", "CanvasText"],
    ['[data-slot="drawer-handle"] > span', "background-color", "CanvasText"],
    ['[data-slot="skeleton"]', "background-color", "GrayText"],
    ['[data-slot="hint-content"]', "outline", "1px solid CanvasText"],
    ["::-webkit-scrollbar-thumb:hover", "background-color", "CanvasText"],
  ];
  for (const [selector, property, value] of cases) {
    assert.equal(valueOf(selector, property), value, selector);
  }
  for (const name of [
    "separator",
    "menu-separator",
    "select-separator",
    "combo-box-separator",
    "command-separator",
    "button-group-separator",
    "one-time-code-separator",
  ]) {
    const selector = `[data-slot="${name}"]`;
    assert.equal(valueOf(selector, "background-color"), "CanvasText", name);
  }
});

// The rows of every list that a keyboard walks through without the focus on the row itself.
const rows = [
  "menu-item",
  "menu-check-item",
  "menu-radio-item",
  "menu-link-item",
  "menu-inner-trigger",
  "select-item",
  "combo-box-item",
  "command-item",
];

test("the row under the keyboard is the Highlight, and no other row draws a box", () => {
  for (const name of rows) {
    const row = `[data-slot="${name}"]`;
    const highlighted = `${row}[data-highlighted]`;
    assert.equal(valueOf(row, "outline-style"), "none", name);
    assert.equal(valueOf(highlighted, "background-color"), "Highlight", name);
    assert.equal(valueOf(`${highlighted} *`, "color"), "HighlightText", name);
    assert.equal(valueOf(`${row}[data-disabled] *`, "color"), "GrayText", name);
  }
});

test("words on a Highlight turn off the ground the browser draws behind them", () => {
  const wordsOnHighlight = [
    '[data-slot="toggle"][data-pressed]',
    '[data-slot="toggle-group-item"][data-pressed]',
    '[data-slot="side-bar-link"][aria-current="page"]',
    '[data-slot="side-bar-button"][aria-current="page"]',
    '[data-slot="pagination-link"][aria-current="page"]',
    '[data-slot="calendar-day"][data-look="chosen"] > button',
    '[data-slot="calendar-day"][data-look="between"] > button',
    '[data-slot="one-time-code-input"]:focus-visible',
    ...rows.map((name) => `[data-slot="${name}"][data-highlighted]`),
  ];
  for (const selector of wordsOnHighlight) {
    assert.equal(valueOf(selector, "forced-color-adjust"), "none", selector);
    assert.equal(valueOf(selector, "color"), "HighlightText", selector);
  }
  // Elsewhere the browser keeps its forced colors: only the marks of a Chart keep their own.
  const kept = rules
    .filter((rule) => rule.declarations.has("forced-color-adjust"))
    .flatMap((rule) => rule.selectors)
    .filter((selector) => !wordsOnHighlight.includes(selector));
  assert.deepEqual(kept, [
    '[data-slot="chart-legend"] [aria-hidden="true"]',
    '[data-slot="chart-hint"] [aria-hidden="true"]',
  ]);
});

test("what can't be used is in GrayText", () => {
  for (const name of [
    "switch",
    "radio-group-item",
    "check",
    "toggle",
    "toggle-group-item",
    "tabs-trigger",
  ]) {
    assert.equal(
      valueOf(`[data-slot="${name}"][data-disabled]`, "color"),
      "GrayText",
      name,
    );
  }
  assert.equal(
    valueOf('[data-slot="slider-range"][data-disabled]', "background-color"),
    "GrayText",
  );
});

test("the current link of the Navigation menu keeps its own rule, which the block never repeats", () => {
  assert.doesNotMatch(block, /navigation-menu/);
  assert.match(
    readFileSync(new URL("navigation-menu.tsx", folder), "utf8"),
    /forced-colors:group-data-active\/navigation-menu-link:underline/,
  );
});
