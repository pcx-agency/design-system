import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { measuresForHoverCard as measures } from "../source/components/hover-card-measures.ts";
import { layerClasses } from "../source/components/layer.ts";

// The classes of the hover card, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/hover-card.tsx", import.meta.url),
  "utf8",
);

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The pixels a class of the unit of space draws, such as 16 for `p-4`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const content = partSource("ContentForHoverCard");
const classes = content.split(/[\s"]+/);

test("the parts of the hover card carry the long letter form, and the measures count them", () => {
  for (const name of [
    "HoverCard",
    "TriggerForHoverCard",
    "ContentForHoverCard",
  ]) {
    assert.match(source, new RegExp(`export const ${name} =`), name);
  }
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
  assert.doesNotMatch(source, /HoverCard[A-Z]/);
});

test("every part exports the type of its props, named by the naming rule", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  for (const name of parts) {
    assert.match(
      source,
      new RegExp(`^export type PropsFor${name}\\b`, "m"),
      name,
    );
  }
});

test("the card is the panel of the menu, taken from the layer and never retyped", () => {
  assert.match(content, /layerClasses\.panel/);
  assert.match(content, /layerClasses\.motion/);
  // The positioner's own `outline-none` is not the panel's.
  const typed = new Set(
    [...content.matchAll(/"([^"\n]*)"/g)].flatMap(([, text = ""]) =>
      text.split(" "),
    ),
  );
  for (const name of layerClasses.panel.split(" ")) {
    if (name !== "outline-none") {
      assert.ok(!typed.has(name), `the hover card retypes ${name}`);
    }
  }
  assert.ok(layerClasses.panel.includes(`backdrop-blur-[${measures.blur}px]`));
  assert.ok(layerClasses.panel.includes(`bg-ground/${measures.wash}`));
  assert.ok(layerClasses.motion.includes(`duration-${measures.motion}`));
});

test("the measures hold the card: its width and its room, 8 pixels from its link and from the window", () => {
  assert.equal(pixelsOf(classes, "w"), measures.width);
  assert.equal(pixelsOf(classes, "p"), measures.padding);
  assert.ok(classes.includes("origin-(--transform-origin)"));
  assert.ok(classes.includes("max-h-(--available-height)"));
  assert.match(content, new RegExp(`sideOffset = ${measures.offset},`));
  assert.match(
    content,
    new RegExp(`collisionPadding=\\{${measures.windowRoom}\\}`),
  );
  assert.match(content, /layerClasses\.positioner/);
  assert.match(content, /Portal container=\{container\}/);
});

test("the delays are Base UI's own, read from its code", () => {
  const constants = readFileSync(
    new URL(
      "../node_modules/@base-ui/react/preview-card/utils/constants.js",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(constants, new RegExp(`OPEN_DELAY = .*${measures.delay};`));
  assert.match(constants, new RegExp(`CLOSE_DELAY = .*${measures.closing};`));
  assert.doesNotMatch(source, /delay=|closeDelay=/);
});

test("the trigger is a real link of Base UI, with the focus outline of the button", () => {
  const trigger = partSource("TriggerForHoverCard");
  assert.match(trigger, /PrimitiveForPreviewCard\.Trigger/);
  assert.ok(trigger.includes("buttonClasses.focus"));
  assert.doesNotMatch(trigger, /transition|duration-/);
  const preview = readFileSync(
    new URL(
      "../node_modules/@base-ui/react/preview-card/trigger/PreviewCardTrigger.js",
      import.meta.url,
    ),
    "utf8",
  );
  // Base UI renders an anchor, and opens on a mouse only, and on the focus.
  assert.match(preview, /useRenderElement\)\('a'/);
  assert.match(preview, /mouseOnly: true/);
  // The focus waits for the same delay as the pointer.
  assert.match(
    preview,
    /useFocus\)\(floatingRootContext, \{\s+delay: delayWithDefault/,
  );
});

test("the card passes on what it does where the window has no room", () => {
  assert.match(source, /"sideOffset" \| "collisionAvoidance"/);
  assert.ok(content.includes("collisionAvoidance={collisionAvoidance}"));
});

test("the move of the card is one unit, read from the motion of the layers", () => {
  assert.equal(measures.move, measures.unit);
  assert.ok(
    layerClasses.motion.includes(
      "data-[side=top]:data-starting-style:translate-y-1",
    ),
  );
  assert.equal(measures.move, 4);
});

test("the hover card has no size, no arrow and no backdrop, and stands still with reduced motion", () => {
  assert.doesNotMatch(source, /\bsize\b/);
  assert.doesNotMatch(source, /Arrow|Backdrop/);
  assert.match(layerClasses.motion, /motion-reduce:transition-none/);
  assert.doesNotMatch(source, /motion-reduce/);
});

test("nothing in the hover card types a color, a shadow or an icon library", () => {
  assert.doesNotMatch(source, /#[\da-fA-F]{3,8}\b/);
  assert.doesNotMatch(source, /\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\(/);
  assert.doesNotMatch(source, /\bshadow-|\bring-1\b|box-shadow/);
  assert.doesNotMatch(source, /lucide|react-icons|heroicons|phosphor|tabler/);
});
