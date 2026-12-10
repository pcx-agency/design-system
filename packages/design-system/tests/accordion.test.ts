import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { accordionMeasures as measures } from "../source/components/accordion-measures.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";

// The classes of the part, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/accordion.tsx", import.meta.url),
  "utf8",
);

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

// The pixels a class of the unit of space draws, such as 56 for `min-h-14`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const trigger = partSource("AccordionTrigger");
const triggerClasses = classesWith(trigger, "group/accordion-trigger");
const content = partSource("AccordionContent");
const contentClasses = classesWith(content, "accordion-panel-height");

test("the measures hold the trigger: the full width, 56 pixels at least, 16 above and below", () => {
  // The trigger fills its heading, and reaches past it by its own measure at each side.
  assert.ok(triggerClasses.includes("flex-1"));
  assert.equal(pixelsOf(triggerClasses, "min-h"), measures.trigger.height);
  assert.equal(pixelsOf(triggerClasses, "py"), measures.trigger.padding);
  assert.equal(pixelsOf(triggerClasses, "gap"), measures.trigger.gap);
  // One line of the sub-heading style, 24 pixels, with the room above and below it.
  assert.equal(measures.trigger.height, 24 + 2 * measures.trigger.padding);
  // A press has at least the 44 pixels of a touch target without an unseen box.
  assert.equal(measures.touch, 44);
  assert.ok(measures.trigger.height >= measures.touch);
});

test("the trigger is the sub-heading style in the ink, with no fill under the pointer", () => {
  assert.ok(triggerClasses.includes("text-sub-heading"));
  assert.ok(triggerClasses.includes("text-ink"));
  assert.ok(!triggerClasses.some((name) => /(?:^|:)bg-/.test(name)));
  assert.ok(!triggerClasses.some((name) => name.startsWith("hover:")));
});

test("the chevron is 20 pixels, points down, points up while the panel is open, and takes the ink", () => {
  assert.match(trigger, /<IconChevron\b/);
  const chevron = classesWith(trigger, "rotate-90");
  assert.ok(chevron.includes(`size-${measures.icon / measures.unit}`));
  assert.ok(chevron.includes("rotate-90"));
  assert.ok(
    chevron.includes("group-data-panel-open/accordion-trigger:-rotate-90"),
  );
  assert.ok(chevron.includes("text-muted-ink"));
  assert.ok(chevron.includes("group-hover/accordion-trigger:text-ink"));
  assert.ok(
    chevron.includes("group-data-panel-open/accordion-trigger:text-ink"),
  );
  // Only opacity and translate move: the chevron turns at once.
  assert.ok(!chevron.some((name) => name.includes("transition")));
});

test("the trigger reads the focus outline and the disabled look from the button", () => {
  assert.ok(trigger.includes("buttonClasses.focus"));
  assert.ok(trigger.includes("buttonClasses.disabled"));
  assert.ok(!triggerClasses.includes("outline-focus"));
  assert.ok(triggerClasses.includes("text-start"));
});

// The offset of an outline is written in pixels, not in units of space.
test("the focus outline is rounded and stands inside the trigger, clear of the dashes and of the words", () => {
  assert.ok(triggerClasses.includes("rounded-control"));
  assert.ok(
    triggerClasses.includes(
      `focus-visible:outline-offset-focus-in-${measures.focusInset}`,
    ),
  );
  // The trigger reaches past its words and takes the same room inside, so the words stay.
  assert.ok(triggerClasses.includes(`-mx-${measures.reach / measures.unit}`));
  assert.equal(pixelsOf(triggerClasses, "px"), measures.reach);
  // The classes of the trigger stand after the button's, so its offset wins over the button's.
  assert.ok(
    trigger.indexOf("buttonClasses.focus") <
      trigger.indexOf("group/accordion-trigger"),
  );
  // The line of the outline is 2 pixels: it keeps clear of the dashes, and of the words.
  const line = 2;
  assert.ok(measures.focusInset - line >= 4);
  assert.ok(measures.reach - measures.focusInset >= 8);
  assert.ok(measures.trigger.padding - measures.focusInset >= 8);
});

test("the heading of an item is a real heading, third by default, and the caller can change it", () => {
  assert.equal(measures.level, 3);
  assert.match(trigger, new RegExp(`headingLevel = ${measures.level},`));
  assert.match(source, /\{ 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" \}/);
  assert.match(trigger, /AccordionPrimitive\.Header/);
  assert.match(trigger, /data-slot="accordion-header"/);
});

test("the panel is the body style in the muted ink, with 16 pixels under it", () => {
  assert.ok(contentClasses.includes("text-body"));
  assert.ok(contentClasses.includes("text-muted-ink"));
  // The block inside holds the room under the answer, and breaks its words so that no word is
  // left alone on the last line, where the browser knows how.
  assert.match(
    content,
    new RegExp(`"pb-${measures.bottomRoom / measures.unit} text-pretty"`),
  );
});

test("the panel moves its height over 140 milliseconds, as every layer, and stands still with reduced motion", () => {
  assert.equal(measures.motion, menuMeasures.motion);
  assert.ok(contentClasses.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(contentClasses.includes("transition-[height]"));
  assert.ok(contentClasses.includes("motion-reduce:transition-none"));
  assert.ok(contentClasses.includes("h-(--accordion-panel-height)"));
  assert.ok(contentClasses.includes("data-starting-style:h-0"));
  assert.ok(contentClasses.includes("data-ending-style:h-0"));
  assert.ok(!contentClasses.some((name) => /translate|opacity/.test(name)));
});

test("the panel keeps 8 pixels of room inside and takes them back outside, so the words stay", () => {
  assert.equal(measures.room, 2 * measures.unit);
  assert.ok(contentClasses.includes(`-mx-${measures.room / measures.unit}`));
  assert.ok(contentClasses.includes(`px-${measures.room / measures.unit}`));
});

test("the names the classes wait for are the names Base UI sets", () => {
  const base = (path: string) =>
    readFileSync(
      new URL(
        `../node_modules/@base-ui/react/accordion/${path}`,
        import.meta.url,
      ),
      "utf8",
    );
  assert.match(
    base("panel/AccordionPanelCssVars.js"),
    /'--accordion-panel-height'/,
  );
  assert.match(
    base("trigger/AccordionTriggerDataAttributes.js"),
    /panelOpen = exports\.panelOpen = 'data-panel-open'/,
  );
  const attributes = base("panel/AccordionPanelDataAttributes.js");
  assert.match(attributes, /exports\.startingStyle = /);
  assert.match(attributes, /exports\.endingStyle = /);
});

test("the items are divided by the dashed hairline, with no line above the first or below the last", () => {
  const root = classesWith(partSource("Accordion"), "dash-between");
  assert.ok(root.includes("dash-between"));
  // No border on an item or a trigger.
  assert.doesNotMatch(source, /\bborder(?:-[a-z]+)?\b/);
});

test("the words of a closed panel stay in the page by default, and one prop turns that off", () => {
  const accordion = partSource("Accordion");
  assert.match(accordion, /isWordsKept = true/);
  assert.match(accordion, /keepMounted=\{isWordsKept\}/);
  assert.match(accordion, /hiddenUntilFound=\{isWordsKept\}/);
});

test("`multiple` passes through, and the dead selectors of ShadCN are gone", () => {
  assert.doesNotMatch(source, /type="multiple"/);
  assert.doesNotMatch(
    source,
    /data-\[state=|animate-accordion|group-aria-expanded/,
  );
  assert.match(partSource("Accordion"), /\.\.\.props/);
});

test("the part has no size prop and no shadow", () => {
  assert.doesNotMatch(source, /\bsize\b(?!-)/);
  assert.doesNotMatch(source, /shadow|ring-/);
});

test("the measures count the exported parts, each with a type of its props and a data-slot", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.equal(parts.length, measures.parts);
  for (const name of parts) {
    assert.match(source, new RegExp(`^export type ${name}Props\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\b${name}Props\\b`), name);
    assert.match(partSource(name), /data-slot="accordion/, name);
  }
});
