import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { closeButtonLook, layerClasses } from "../source/components/layer.ts";

const read = function read(name: string): string {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};

const menu = read("menu.tsx");
const select = read("select.tsx");
const theme = readFileSync(
  new URL("../generated/theme.css", import.meta.url),
  "utf8",
);

// The Menu and the Select take the positioner and the panel of the layers by name, as every
// panel does.
test("the panel of a layer is the panel of the Menu and of the Select", () => {
  for (const [name, code] of [
    ["Menu", menu],
    ["Select", select],
  ] as const) {
    assert.match(code, /className=\{layerClasses\.positioner\}/, name);
    assert.match(code, /layerClasses\.panel,/, name);
  }
});

// The Select opens only below or above its trigger, so its motion names those two sides only,
// and the motion of every other panel adds the two sides an inner menu opens at.
test("the motion of a panel is the motion of the Menu, which the Select starts with", () => {
  assert.match(menu, /layerClasses\.panel,\s*layerClasses\.motion,/);
  assert.match(
    select,
    /layerClasses\.panel,\s*layerClasses\.motionAboveOrBelow,/,
  );
  assert.ok(
    layerClasses.motion.startsWith(`${layerClasses.motionAboveOrBelow} `),
  );
  assert.doesNotMatch(layerClasses.motionAboveOrBelow, /side=(?:left|right)/);
  for (const side of ["left", "right"]) {
    assert.ok(layerClasses.motion.includes(`data-[side=${side}]`), side);
  }
});

test("the motion of a layer takes the time of motion and stops for reduced motion", () => {
  assert.equal(layout.durations.motion.milliseconds, 140);
  for (const classes of [layerClasses.motion, layerClasses.scrim]) {
    assert.match(classes, /(?:^| )duration-motion(?: |$)/);
    assert.match(classes, /(?:^| )motion-reduce:transition-none(?: |$)/);
  }
});

test("the scrim is a flat wash from the theme, with no blur", () => {
  assert.match(layerClasses.scrim, /(?:^| )bg-scrim(?: |$)/);
  assert.doesNotMatch(layerClasses.scrim, /blur/);
  assert.match(theme, /--color-scrim: var\(--role-scrim\);/);
  // Both themes name the role.
  assert.equal(theme.match(/--role-scrim:/g)?.length, 2);
});

test("a surface that takes the page over is the solid ground", () => {
  assert.match(layerClasses.surface, /(?:^| )bg-ground(?: |$)/);
  assert.match(layerClasses.surface, /(?:^| )border-strong-line(?: |$)/);
});

test("no layer class has a shadow, a gradient or a typed color", () => {
  for (const classes of Object.values(layerClasses)) {
    assert.doesNotMatch(classes, /shadow|gradient|#[0-9a-f]{3,8}\b|rgb|oklch/i);
  }
});

test("a scrim and a positioner stand above the page, at one level", () => {
  assert.match(layerClasses.scrim, /(?:^| )z-50(?: |$)/);
  assert.match(layerClasses.positioner, /(?:^| )z-50(?: |$)/);
  assert.match(layerClasses.positioner, /(?:^| )isolate(?: |$)/);
});

test("the head keeps 32 pixels clear of the close button, at the end of the line in either direction", () => {
  assert.match(layerClasses.surface, /(?:^| )group\/layer(?: |$)/);
  assert.match(
    layerClasses.header,
    /(?:^| )group-data-\[close-button\]\/layer:pe-8(?: |$)/,
  );
  assert.deepEqual(layerClasses.close.split(" ").toSorted(), [
    "absolute",
    "end-3",
    "top-3",
  ]);
  // Nothing about the button or its room names the left or the right.
  assert.doesNotMatch(
    `${layerClasses.header} ${layerClasses.close}`,
    /(?:^|[ :])(?:pr|pl|left|right)-/,
  );
});

test("the words under the name of a surface leave no word alone on the last line", () => {
  assert.match(layerClasses.description, /(?:^| )text-pretty(?: |$)/);
});

test("the close button of a surface is the small button of the ink with no line", () => {
  assert.deepEqual(closeButtonLook, {
    variant: "ghost",
    color: "ink",
    size: "icon-small",
  });
});

// Every part reads the shared classes and never types a set of them again, in any order and
// with any classes beside them, the Menu and the Select too, which drew the panel first.
test("no part types a set of the classes the layers share", () => {
  const folder = new URL("../source/components/", import.meta.url);
  const sets = Object.entries(layerClasses)
    .map(([key, classes]) => ({ key, names: classes.split(" ") }))
    .filter((set) => set.names.length >= 3);
  for (const name of readdirSync(folder)) {
    if (!name.endsWith(".tsx")) {
      continue;
    }
    const part = readFileSync(new URL(name, folder), "utf8");
    for (const [, text = ""] of part.matchAll(/["`]([^"`\n]+)["`]/g)) {
      const typed = new Set(text.split(" "));
      for (const set of sets) {
        assert.ok(
          !set.names.every((one) => typed.has(one)),
          `${name} types the ${set.key} of a layer: use layerClasses.${set.key}`,
        );
      }
    }
  }
});
