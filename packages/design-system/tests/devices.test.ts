import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { deviceMeasures } from "../source/devices.ts";

// The devices are typed in two files by nature: their classes in devices.css, and their
// measures in devices.ts, which a page reads. These tests hold the two together, so a page
// never says of a device what the stylesheet does not draw.

const stylesheet = readFileSync(
  new URL("../source/devices.css", import.meta.url),
  "utf8",
).replaceAll(/\/\*[\s\S]*?\*\//g, "");

// The rules of one utility, from its name to the brace that closes it.
const rulesOf = function rulesOf(name: string) {
  const start = stylesheet.indexOf(`@utility ${name} {`);
  assert.notEqual(start, -1, `devices.css defines no utility ${name}`);
  return stylesheet.slice(start, stylesheet.indexOf("\n}", start));
};

const unit = "var(--spacing)";

test("the tile of the hatch is its measure", () => {
  const { tile } = deviceMeasures.hatch;
  assert.ok(rulesOf("hatch").includes(`background-size: ${tile}px ${tile}px;`));
});

test("the ring and the dot are one size, and the dot stands in a ring of the ground", () => {
  const { size, ring } = deviceMeasures.point;
  for (const name of ["point", "point-dot"]) {
    const rules = rulesOf(name);
    assert.ok(rules.includes(`width: ${size}px;`), name);
    assert.ok(rules.includes(`height: ${size}px;`), name);
    assert.ok(rules.includes("border-radius: 50%;"), name);
  }
  const dot = rulesOf("point-dot");
  assert.ok(
    dot.includes(
      `box-shadow: 0 0 0 ${ring}px var(--point-ground, var(--role-ground));`,
    ),
  );
  // The fill of the dot is a border, which a system that forces its colors keeps.
  assert.ok(dot.includes(`border: calc(${size}px / 2) solid currentColor;`));
  assert.doesNotMatch(dot, /background/);
});

test("a tick stands at every step of its measure, and every fifth is long", () => {
  const { units, height, long } = deviceMeasures.tick;
  const rules = rulesOf("ticks");
  const step = `var(--tick-step, calc(${unit} * ${units}))`;
  assert.ok(rules.includes(`height: calc(${unit} * ${height});`));
  assert.ok(rules.includes(`calc(${step} * ${long}) 100%,`));
  assert.ok(rules.includes(`${step} 50%;`));
});

test("a cell of the grid is its measure, and every fifth line is strong", () => {
  const { units, strong } = deviceMeasures.grid;
  const rules = rulesOf("figure-grid");
  assert.ok(
    rules.includes(
      `--figure-grid-cell: var(--grid-step, calc(${unit} * ${units}));`,
    ),
  );
  assert.ok(
    rules.includes(
      `--figure-grid-block: calc(var(--figure-grid-cell) * ${strong});`,
    ),
  );
  assert.equal(rules.match(/var\(--role-strong-line\)/g)?.length, 2);
  assert.equal(rules.match(/var\(--role-line\)/g)?.length, 2);
});

test("no device has a glow or a soft shadow: a ring has hard edges", () => {
  const shadows = [...stylesheet.matchAll(/box-shadow: ([^;]+);/g)].map(
    ([, value = ""]) => value,
  );
  assert.ok(shadows.length > 0, "no ring was found");
  for (const value of shadows) {
    assert.match(value, /^(?:inset )?0 0 0 \S+ var\(/, value);
  }
  assert.doesNotMatch(stylesheet, /radial-gradient|filter:|text-shadow/);
});
