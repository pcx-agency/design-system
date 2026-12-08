import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio } from "../source/color-math.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { tabsMeasures as measures } from "../source/components/tabs-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the tabs, read from the source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/tabs.tsx", import.meta.url),
  "utf8",
);

// The installed Base UI tabs, whose variables and attributes the classes name.
const baseUI = function baseUI(path: string) {
  return readFileSync(
    new URL(`../node_modules/@base-ui/react/tabs/${path}`, import.meta.url),
    "utf8",
  );
};

// The classes of a named constant in the source, joined from its strings.
const classesOf = function classesOf(name: string) {
  const [, text = ""] =
    new RegExp(`const ${name} =([^;]*);`).exec(source) ?? [];
  return [...text.matchAll(/"([^"]*)"/g)]
    .flatMap(([, part = ""]) => part.split(" "))
    .filter(Boolean);
};

// The text of a named constant in the source, up to its semicolon.
const classesText = function classesText(name: string) {
  return new RegExp(`const ${name} =([^;]*);`).exec(source)?.[1] ?? "";
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The pixels a class of the unit of space draws, such as 10 for `h-10`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const escaped = prefix.replaceAll("[", "\\[").replaceAll("]", "\\]");
  const found = classes.find((name) =>
    new RegExp(`^${escaped}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in ${classes.join(" ")}`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const trigger = classesOf("classesForTrigger");
const indicator = classesOf("classesForIndicator");
const flat = classesOf("classesForIndicatorFlat");
const upright = classesOf("classesForIndicatorUpright");
const list = classesOf("classesForList");

test("the measures hold the tab: its height, padding, gap and icon", () => {
  assert.equal(pixelsOf(trigger, "h"), measures.tab.height);
  assert.equal(pixelsOf(trigger, "px"), measures.tab.padding);
  assert.equal(pixelsOf(trigger, "gap"), measures.tab.gap);
  assert.ok(
    trigger.includes(
      `[&_svg:not([class*='size-'])]:size-${measures.icon / measures.unit}`,
    ),
  );
  assert.equal(measures.tab.height % measures.unit, 0);
});

test("a tab is the small style at the semi-bold weight, muted, and ink when current or under the pointer", () => {
  for (const name of [
    "text-small",
    "font-semi-bold",
    "text-muted-ink",
    "hover:text-ink",
    "data-active:text-ink",
  ]) {
    assert.ok(trigger.includes(name), name);
  }
  assert.ok(!trigger.some((name) => name.includes("bg-")));
});

test("the line of the current tab is Electric Blue with round ends, drawn by the indicator, and slides over the motion", () => {
  assert.match(source, /<TabsPrimitive\.Indicator/);
  assert.ok(indicator.includes("bg-electric-blue-ink"));
  // Its two ends are round, as the handle of the drawer and the track of the slider are.
  assert.ok(indicator.includes("rounded-pill"));
  assert.ok(indicator.includes(`duration-${measures.motion}`));
  assert.ok(indicator.includes("motion-reduce:transition-none"));
  assert.equal(
    pixelsOf(flat, "data-[orientation=horizontal]:h"),
    measures.indicator,
  );
  assert.equal(
    pixelsOf(upright, "data-[orientation=vertical]:w"),
    measures.indicator,
  );
  for (const name of [
    "data-[orientation=horizontal]:w-(--active-tab-width)",
    "data-[orientation=horizontal]:translate-x-(--active-tab-left)",
    "data-[orientation=vertical]:h-(--active-tab-height)",
    "data-[orientation=vertical]:translate-y-(--active-tab-top)",
  ]) {
    assert.ok([...flat, ...upright].includes(name), name);
  }
});

test("the list stands on a hairline in the quiet line, and scrolls inside itself, never the page", () => {
  assert.equal(measures.hairline, 1);
  assert.ok(list.includes("data-[orientation=horizontal]:border-b"));
  assert.ok(list.includes("data-[orientation=horizontal]:border-line"));
  assert.ok(list.includes("data-[orientation=horizontal]:overflow-x-auto"));
  assert.ok(list.includes("data-[orientation=vertical]:border-r"));
  assert.ok(!list.some((name) => name.includes("strong-line")));
});

test("the room between the list and its panel is the measures", () => {
  const tabs = classesOf("classesForTabs");
  assert.equal(pixelsOf(tabs, "gap"), measures.room.flat);
  assert.equal(
    pixelsOf(tabs, "data-[orientation=vertical]:gap"),
    measures.room.upright,
  );
});

test("a tab and a panel read the touch target, the focus outline and the disabled look from the button", () => {
  const code = source.slice(source.indexOf("const classesForTrigger"));
  for (const name of ["touch", "focus", "disabled"]) {
    assert.match(
      code.slice(0, code.indexOf(";")),
      new RegExp(`buttonClasses\\.${name}\\b`),
      name,
    );
  }
  assert.match(classesText("classesForContent"), /buttonClasses\.focus\b/);
  // Nothing of the button's classes is typed again.
  for (const name of [
    "outline-focus",
    "pointer-coarse:after:min-h-11",
    "data-disabled:opacity-50",
  ]) {
    assert.ok(!source.includes(name), name);
  }
  assert.equal(measures.touch, 44);
});

// The offset of an outline is written in pixels, not in units of space.
test("the focus outline stands inside the tab, because the scrolling list would clip one outside", () => {
  assert.equal(measures.focusInset, 4);
  assert.ok(
    trigger.includes(`focus-visible:-outline-offset-${measures.focusInset}`),
  );
});

test("in a column the touch box doesn't grow, so the boxes of stacked tabs never overlap", () => {
  assert.ok(
    trigger.includes(
      "data-[orientation=vertical]:pointer-coarse:after:min-h-0",
    ),
  );
  assert.ok(measures.tab.height < measures.touch);
});

test("a panel keeps its words in the HTML by default, under the name of the other parts", () => {
  const content = partSource("TabsContent");
  assert.match(content, /isWordsKept = true/);
  assert.match(content, /keepMounted=\{isWordsKept\}/);
  assert.doesNotMatch(content, /keepMounted = /);
  assert.ok(classesOf("classesForContent").length > 0);
});

test("the unit and the time are the menu's", () => {
  assert.equal(measures.unit, menuMeasures.unit);
  assert.equal(measures.motion, menuMeasures.motion);
});

test("every variable and attribute the classes read is one Base UI writes", () => {
  const variables = baseUI("indicator/TabsIndicatorCssVars.js");
  for (const name of [
    "--active-tab-left",
    "--active-tab-top",
    "--active-tab-width",
    "--active-tab-height",
  ]) {
    assert.ok(source.includes(`(${name})`), name);
    assert.ok(variables.includes(`'${name}'`), name);
  }
  const attributes = baseUI("indicator/TabsIndicatorDataAttributes.js");
  assert.ok(attributes.includes("'data-orientation'"));
  assert.ok(
    baseUI("list/TabsListDataAttributes.js").includes("'data-orientation'"),
  );
  assert.ok(source.includes("data-[orientation=horizontal]:"));
  assert.ok(source.includes("data-[orientation=vertical]:"));
  assert.ok(baseUI("tab/TabsTabDataAttributes.js").includes("'data-active'"));
  assert.ok(source.includes("data-active:text-ink"));
});

test("the tabs have no size prop, and every piece carries its slot", () => {
  assert.doesNotMatch(source, /\bsize\b\??:/);
  for (const slot of ["tabs", "tabs-list", "tabs-trigger", "tabs-content"]) {
    assert.ok(source.includes(`data-slot="${slot}"`), slot);
  }
  assert.ok(source.includes('data-slot="tabs-indicator"'));
});

test("the measures count the exported parts", () => {
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
});

test("the letters of a tab reach AA and the line reaches 3 to 1, on the ground, in each theme", () => {
  assert.ok(themes.length > 0);
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const muted = resolveColor(document, "role.muted-ink").hex;
    const ink = resolveColor(document, "role.ink").hex;
    const blue = resolveColor(document, "role.electric-blue-ink").hex;
    assert.ok(contrastRatio(muted, ground) >= 4.5, `${theme} quiet tab`);
    assert.ok(contrastRatio(ink, ground) >= 4.5, `${theme} current tab`);
    assert.ok(contrastRatio(blue, ground) >= 3, `${theme} line`);
  }
});
