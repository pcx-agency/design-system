import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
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

// The classes every tab, indicator and list takes, then the classes of each look.
const trigger = classesOf("classesForTrigger");
const triggerLine = classesOf("classesForTriggerLine");
const triggerPill = classesOf("classesForTriggerPill");
const indicator = classesOf("classesForIndicator");
const indicatorLine = classesOf("classesForIndicatorLine");
const flat = classesOf("classesForIndicatorFlat");
const vertical = classesOf("classesForIndicatorVertical");
const indicatorPill = classesOf("classesForIndicatorPill");
const list = classesOf("classesForList");
const listLine = classesOf("classesForListLine");
const listPill = classesOf("classesForListPill");

test("the measures hold the tab: its height, padding, gap and icon", () => {
  assert.equal(pixelsOf(triggerLine, "h"), measures.tab.height);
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
  ]) {
    assert.ok(trigger.includes(name), name);
  }
  assert.ok(triggerLine.includes("data-active:text-ink"));
  for (const classes of [trigger, triggerLine, triggerPill]) {
    assert.ok(!classes.some((name) => name.includes("bg-")));
  }
});

test("the line of the current tab is Electric Blue with round ends, drawn by the indicator, and slides over the motion", () => {
  assert.match(source, /<TabsPrimitive\.Indicator/);
  assert.ok(indicatorLine.includes("bg-electric-blue-ink"));
  // Its two ends are round, as the handle of the drawer and the track of the slider are.
  assert.ok(indicator.includes("rounded-pill"));
  assert.ok(indicator.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(indicator.includes("motion-reduce:transition-none"));
  assert.equal(
    pixelsOf(flat, "data-[orientation=horizontal]:h"),
    measures.indicator,
  );
  assert.equal(
    pixelsOf(vertical, "data-[orientation=vertical]:w"),
    measures.indicator,
  );
  for (const name of [
    "data-[orientation=horizontal]:w-(--active-tab-width)",
    "data-[orientation=horizontal]:translate-x-(--active-tab-left)",
    "data-[orientation=vertical]:h-(--active-tab-height)",
    "data-[orientation=vertical]:translate-y-(--active-tab-top)",
  ]) {
    assert.ok([...flat, ...vertical].includes(name), name);
  }
});

test("the list stands on a hairline in the quiet line, and scrolls inside itself, never the page", () => {
  assert.equal(measures.hairline, 1);
  assert.ok(listLine.includes("data-[orientation=horizontal]:border-b"));
  assert.ok(listLine.includes("data-[orientation=horizontal]:border-line"));
  assert.ok(list.includes("data-[orientation=horizontal]:overflow-x-auto"));
  assert.ok(listLine.includes("data-[orientation=vertical]:border-r"));
  for (const classes of [list, listLine, listPill]) {
    assert.ok(!classes.some((name) => name.includes("strong-line")));
  }
});

test("the room between the list and its panel is the measures", () => {
  const tabs = classesOf("classesForTabs");
  assert.equal(pixelsOf(tabs, "gap"), measures.room.flat);
  assert.equal(
    pixelsOf(tabs, "data-[orientation=vertical]:gap"),
    measures.room.vertical,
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
  assert.equal(measures.focusInset, layout.focus.insets["4"].pixels);
  assert.ok(
    triggerLine.includes(
      `focus-visible:outline-offset-focus-in-${measures.focusInset}`,
    ),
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

test("on a touch screen a row of line tabs keeps room for the touch box the list clips", () => {
  const room = pixelsOf(
    listLine,
    "data-[orientation=horizontal]:pointer-coarse:py",
  );
  assert.equal(measures.tab.height + room * 2, measures.touch);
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

test("the pill look draws the numbers of the measures: the list, the tab, the room, the gap and the corner", () => {
  const { pill } = measures;
  assert.equal(
    pixelsOf(listPill, "data-[orientation=horizontal]:h"),
    pill.height,
  );
  assert.equal(pixelsOf(triggerPill, "h"), pill.tab);
  assert.equal(pixelsOf(listPill, "p"), pill.room);
  assert.equal(pixelsOf(listPill, "gap"), pill.gap);
  assert.ok(
    listPill.includes(`rounded-[--spacing(${pill.corner / measures.unit})]`),
  );
  assert.ok(listPill.includes("border"));
  assert.ok(listPill.includes("border-line"));
  // The corner is half the height, so a row is a pill, and the hairline and the room inside
  // take the rest of the height on each side of a tab.
  assert.equal(pill.corner * 2, pill.height);
  assert.equal(pill.height - pill.tab, 2 * (measures.hairline + pill.room));
  assert.ok(triggerPill.includes("rounded-pill"));
});

test("the pill look is the pill look of the Toggle group", () => {
  const toggleGroup = readFileSync(
    new URL("../source/components/toggle-group-classes.ts", import.meta.url),
    "utf8",
  );
  for (const name of [
    "gap-0.5",
    "p-0.75",
    `rounded-[--spacing(${measures.pill.corner / measures.unit})]`,
    `data-[orientation=horizontal]:h-${measures.pill.height / measures.unit}`,
    `pill: \`h-${measures.pill.tab / measures.unit} rounded-pill`,
    "data-pressed:border-ring",
  ]) {
    assert.ok(toggleGroup.includes(name), name);
  }
});

test("the current tab of the pill look stands in front of a pill of Electric Blue, with the ring around it", () => {
  for (const name of [
    "bg-electric-blue-fill",
    "border",
    "border-ring",
    "-z-10",
    "w-(--active-tab-width)",
    "h-(--active-tab-height)",
    "translate-x-(--active-tab-left)",
    "translate-y-(--active-tab-top)",
  ]) {
    assert.ok(indicatorPill.includes(name), name);
  }
  // The list is a layer of its own, so the pill stays in front of what is behind the list.
  assert.ok(listPill.includes("isolate"));
  assert.ok(triggerPill.includes("data-active:text-electric-blue-fill-ink"));
  assert.ok(
    triggerPill.includes("data-active:hover:text-electric-blue-fill-ink"),
  );
  // The pill slides and stops sliding with reduced motion, as the line does.
  assert.ok(indicator.includes("motion-reduce:transition-none"));
  // The focus outline stands 1 pixel off the pill, so it never melts into the pill of the
  // current tab, and with the strong line it fills the room inside the list, which clips it.
  assert.ok(
    triggerPill.includes(
      `focus-visible:outline-offset-${measures.pill.focusOffset}`,
    ),
  );
  const strong = layout.lines.find((line) => line.key === "strong")?.pixels;
  assert.equal(measures.pill.focusOffset + (strong ?? 0), measures.pill.room);
});

test("the line look draws no class of the pill look, and the pill look none of the line look", () => {
  const line = [
    ...listLine,
    ...indicatorLine,
    ...flat,
    ...vertical,
    ...triggerLine,
  ];
  const pill = [...listPill, ...indicatorPill, ...triggerPill];
  assert.deepEqual(
    line.filter((name) => pill.includes(name)),
    [],
  );
  // What every look shares holds no class that draws one look only.
  for (const name of ["border-line", "bg-electric-blue-ink", "rounded-pill"]) {
    assert.ok(!list.includes(name), name);
    assert.ok(!trigger.includes(name), name);
  }
  for (const name of ["bg-electric-blue-ink", "bg-electric-blue-fill"]) {
    assert.ok(!indicator.includes(name), name);
  }
});

test("the line is the default look, and the list hands its look to its tabs and its indicator", () => {
  const defaults =
    source.match(/defaultVariants: \{ variant: "line" \}/g) ?? [];
  assert.equal(defaults.length, 3);
  assert.match(source, /createContext<TabsLook>\("line"\)/);
  const listCode = partSource("TabsList");
  assert.match(listCode, /tabsListVariants\(\{ variant: look \}\)/);
  assert.match(listCode, /tabsIndicatorVariants\(\{ variant: look \}\)/);
  assert.match(listCode, /<ContextForTabsLook\.Provider value=\{look\}>/);
  const triggerCode = partSource("TabsTrigger");
  assert.match(triggerCode, /useContext\(ContextForTabsLook\)/);
  assert.match(triggerCode, /tabsTriggerVariants\(\{ variant: look \}\)/);
  assert.equal(measures.looks, 2);
});

test("the letters of the current pill tab reach AA on the fill of Electric Blue, in each theme", () => {
  // The Button holds the same pair for every color it fills, Electric Blue among them.
  for (const theme of themes) {
    const document = themeDocument(theme);
    const fill = resolveColor(document, "role.electric-blue-fill").hex;
    const letters = resolveColor(document, "role.electric-blue-fill-ink").hex;
    const ratio = contrastRatio(letters, fill);
    assert.ok(ratio >= 4.5, `${theme} current pill tab: ${ratio.toFixed(2)}`);
  }
});
