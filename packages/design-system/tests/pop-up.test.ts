import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { layerClasses } from "../source/components/layer.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { popUpMeasures as measures } from "../source/components/pop-up-measures.ts";

// The classes of the pop-up, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/pop-up.tsx", import.meta.url),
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

const content = partSource("PopUpContent");
const classes = content.split(/[\s"]+/);

test("the pop-up exports the parts the page names, and the measures count them", () => {
  for (const name of [
    "PopUp",
    "PopUpTrigger",
    "PopUpContent",
    "PopUpHeader",
    "PopUpTitle",
    "PopUpDescription",
    "PopUpClose",
  ]) {
    assert.match(source, new RegExp(`export const ${name} =`), name);
  }
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
});

test("every part exports the type of its props", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  for (const name of parts) {
    const type = /[dfhlkb]$/.test(name) ? `PropsFor${name}` : `${name}Props`;
    assert.match(source, new RegExp(`^export type ${type}\\b`, "m"), name);
  }
});

test("the panel is the panel of the menu, taken from the layer and never retyped", () => {
  assert.match(content, /layerClasses\.panel/);
  assert.match(content, /layerClasses\.motion/);
  assert.match(source, /import \{ layerClasses \} from "\.\/layer\.ts"/);
  // The positioner's own `outline-none` is not the panel's.
  const typed = new Set(
    [...source.matchAll(/"([^"\n]*)"/g)].flatMap(([, text = ""]) =>
      text.split(" "),
    ),
  );
  for (const name of layerClasses.panel.split(" ")) {
    if (name !== "outline-none") {
      assert.ok(!typed.has(name), `the pop-up retypes ${name}`);
    }
  }
  assert.ok(menuMeasures.panel.blur === measures.blur);
  assert.ok(layerClasses.panel.includes(`backdrop-blur-[${measures.blur}px]`));
  assert.ok(layerClasses.panel.includes(`bg-ground/${measures.wash}`));
  assert.ok(layerClasses.motion.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
});

test("the measures hold the panel: its width, its room and the room between its blocks", () => {
  assert.equal(pixelsOf(classes, "w"), measures.width);
  assert.equal(pixelsOf(classes, "p"), measures.padding);
  assert.equal(pixelsOf(classes, "gap"), measures.gap);
  assert.ok(classes.includes("flex-col"));
  assert.ok(classes.includes("origin-(--transform-origin)"));
  assert.ok(classes.includes("max-h-(--available-height)"));
  assert.ok(classes.includes("max-w-(--available-width)"));
  assert.match(partSource("PopUpHeader"), /flex flex-col gap-1/);
  assert.equal(measures.header, measures.unit);
});

test("the panel sits 8 pixels from its trigger and from the edge of the window, as the menu's does", () => {
  assert.match(content, new RegExp(`sideOffset = ${measures.offset},`));
  assert.match(
    content,
    new RegExp(`collisionPadding=\\{${measures.windowRoom}\\}`),
  );
  assert.equal(measures.offset, 8);
  assert.equal(measures.windowRoom, 8);
  assert.match(content, /layerClasses\.positioner/);
});

test("the content passes the side, the alignment, their offsets and the container to Base UI", () => {
  for (const name of ["align", "alignOffset", "side", "sideOffset"]) {
    assert.match(content, new RegExp(`${name}=\\{${name}\\}`), name);
  }
  assert.match(content, /Portal container=\{container\}/);
});

test("the panel passes on what it does where the window has no room", () => {
  assert.match(source, /"sideOffset" \| "collisionAvoidance"/);
  assert.ok(content.includes("collisionAvoidance={collisionAvoidance}"));
});

test("the move of the panel is one unit, read from the motion of the layers", () => {
  assert.equal(measures.move, measures.unit);
  assert.ok(
    layerClasses.motion.includes(
      "data-[side=top]:data-starting-style:translate-y-1",
    ),
  );
  assert.equal(measures.move, 4);
});

test("the title is the sub-heading style and the words under it the small style in the muted ink", () => {
  assert.match(partSource("PopUpTitle"), /text-sub-heading text-ink/);
  assert.match(
    partSource("PopUpDescription"),
    /text-small text-pretty text-muted-ink/,
  );
});

test("the pop-up has no size, no arrow and no backdrop", () => {
  assert.doesNotMatch(source, /\bsize\b/);
  assert.doesNotMatch(source, /Arrow|Backdrop/);
});

test("the panel stands still with reduced motion, because the layer's motion does", () => {
  assert.match(layerClasses.motion, /motion-reduce:transition-none/);
});

test("nothing in the pop-up types a color, a shadow or an icon library", () => {
  assert.doesNotMatch(source, /#[\da-fA-F]{3,8}\b/);
  assert.doesNotMatch(source, /\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\(/);
  assert.doesNotMatch(source, /\bshadow-|\bring-1\b|box-shadow/);
  assert.doesNotMatch(source, /lucide|react-icons|heroicons|phosphor|tabler/);
});
