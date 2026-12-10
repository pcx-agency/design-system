import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { typography } from "../generated/typography.ts";
import { contrastRatio } from "../source/color-math.ts";
import { hintMeasures as measures } from "../source/components/hint-measures.ts";
import { layerClasses } from "../source/components/layer.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the hint, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/hint.tsx", import.meta.url),
  "utf8",
);

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The pixels a class of the unit of space draws, such as 12 for `px-3`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const content = partSource("HintContent");
const classes = content.split(/[\s"]+/);

test("the hint exports the parts the page names, with their types, and the measures count them", () => {
  for (const name of ["HintProvider", "Hint", "HintTrigger", "HintContent"]) {
    assert.match(source, new RegExp(`export const ${name} =`), name);
    assert.match(source, new RegExp(`^export type ${name}Props\\b`, "m"), name);
  }
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
});

test("the measures hold the height of one line: the small style and the room above and below it", () => {
  const small = typography.styles.find((style) => style.key === "small");
  assert.equal(small?.lineHeightPixels, measures.line);
  assert.ok(classes.includes("text-small"));
  assert.equal(pixelsOf(classes, "py"), measures.padding.block);
  assert.equal(pixelsOf(classes, "px"), measures.padding.inline);
  assert.equal(measures.line + 2 * measures.padding.block, measures.height);
  assert.equal(measures.height, 32);
  assert.ok(classes.includes("rounded-control"));
});

test("the hint is at most 320 pixels wide, 8 pixels from its trigger and from the window", () => {
  // The cap is written in the unit, and the room the window leaves wins where it is smaller.
  assert.ok(
    classes.includes(
      `max-w-[min(--spacing(${measures.width / measures.unit}),var(--available-width))]`,
    ),
  );
  assert.match(content, new RegExp(`sideOffset = ${measures.offset},`));
  assert.match(
    content,
    new RegExp(`collisionPadding=\\{${measures.windowRoom}\\}`),
  );
  assert.match(content, /side = "top"/);
  assert.ok(classes.includes("origin-(--transform-origin)"));
  assert.match(content, /layerClasses\.positioner/);
  assert.match(content, /Portal container=\{container\}/);
});

test("the hint is a flat field in the ink with the ground as its letters, with no arrow and no line", () => {
  assert.ok(classes.includes("bg-ink"));
  assert.ok(classes.includes("text-ground"));
  assert.doesNotMatch(source, /Arrow/);
  assert.ok(!classes.some((name) => /^border/.test(name)));
  assert.doesNotMatch(source, /\bsize\b/);
});

test("the motion is the motion of the layers, 140 milliseconds, and stops for reduced motion", () => {
  assert.match(content, /layerClasses\.motion/);
  assert.match(source, /import \{ layerClasses \} from "\.\/layer\.ts"/);
  assert.ok(layerClasses.motion.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.match(layerClasses.motion, /motion-reduce:transition-none/);
});

test("the hint passes on what it does where the window has no room", () => {
  assert.match(source, /"sideOffset" \| "collisionAvoidance"/);
  assert.ok(content.includes("collisionAvoidance={collisionAvoidance}"));
});

test("the move of the hint is one unit, read from the motion of the layers", () => {
  assert.equal(measures.move, measures.unit);
  assert.ok(
    layerClasses.motion.includes(
      "data-[side=top]:data-starting-style:translate-y-1",
    ),
  );
  assert.equal(measures.move, 4);
});

test("the letters reach AAA on the field, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const hex = (role: string) => resolveColor(document, `role.${role}`).hex;
    const ratio = contrastRatio(hex("ground"), hex("ink"));
    assert.ok(ratio >= measures.contrast, `${theme}: ${ratio.toFixed(2)}`);
  }
});

test("the delays are Base UI's own, read from its code, and the part sets none", () => {
  const read = (path: string) =>
    readFileSync(
      new URL(
        `../node_modules/@base-ui/react/tooltip/${path}`,
        import.meta.url,
      ),
      "utf8",
    );
  assert.match(
    read("utils/constants.js"),
    new RegExp(`OPEN_DELAY = .*${measures.delay};`),
  );
  assert.match(
    read("provider/TooltipProvider.js"),
    new RegExp(`timeout = ${measures.group}`),
  );
  assert.equal(measures.closing, 0);
  assert.doesNotMatch(source, /delay=|closeDelay=|timeout=/);
  // Only a mouse opens it, and the keyboard focus does, so a touch never shows it.
  const trigger = read("trigger/TooltipTrigger.js");
  assert.match(trigger, /mouseOnly: true/);
  assert.match(trigger, /useFocus\)\(floatingRootContext/);
});

test("nothing in the hint types a color, a shadow or an icon library", () => {
  assert.doesNotMatch(source, /#[\da-fA-F]{3,8}\b/);
  assert.doesNotMatch(source, /\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\(/);
  assert.doesNotMatch(source, /\bshadow-|\bring-1\b|box-shadow/);
  assert.doesNotMatch(source, /lucide|react-icons|heroicons|phosphor|tabler/);
});
