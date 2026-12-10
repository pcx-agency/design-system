import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { measuresForSwitch as measures } from "../source/components/switch-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf, keyForShare } from "./source-classes.ts";

// The classes of the switch, read from its source: a test can't run the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}.tsx`, import.meta.url),
    "utf8",
  );
};
const source = read("switch");
const button = read("button");

// The first argument of the first `cva` call, and the classes of a named constant.
const base = baseOf(source);
const [, thumb = ""] = /classesForThumb =\s*\n?\s*"([^"]+)"/.exec(source) ?? [];
const names = `${base} ${thumb}`;
const classes = names.split(" ");

const colorKeys = [
  "deep-tech-purple",
  "electric-blue",
  "digital-pink",
  "innovation-yellow",
  "ink",
  "dark-ink",
  "light-ink",
];

// The role behind each variable of each color, read from the classes of a source.
const rolesOf = function rolesOf(text: string, prefix: string) {
  const result = new Map<string, Record<string, string>>();
  for (const key of colorKeys) {
    const [, block = ""] =
      new RegExp(`"?${key}"?:\\s*\\n?\\s*"([^"]+)"`).exec(text) ?? [];
    const roles: Record<string, string> = {};
    for (const [, name = "", role = ""] of block.matchAll(
      new RegExp(`\\[--${prefix}-([a-z-]+):var\\(--role-([a-z-]+)\\)\\]`, "g"),
    )) {
      roles[name] = role;
    }
    result.set(key, roles);
  }
  return result;
};

const own = rolesOf(source, "switch");
const buttonRoles = rolesOf(button, "button");

test("the switch has the seven colors of the button, each with a fill, a strong fill, the ink of the fill and its own ink", () => {
  assert.equal(own.size, 7);
  for (const key of colorKeys) {
    const roles = own.get(key) ?? {};
    assert.deepEqual(Object.keys(roles).sort(), [
      "fill",
      "fill-ink",
      "fill-strong",
      "ink",
    ]);
  }
});

test("each color of the switch takes the roles the button names for it", () => {
  for (const key of colorKeys) {
    const roles = own.get(key) ?? {};
    const reference = buttonRoles.get(key) ?? {};
    for (const name of ["fill", "fill-ink", "fill-strong", "ink"]) {
      assert.ok(roles[name], `${key} ${name}`);
      assert.equal(roles[name], reference[name], `${key} ${name}`);
    }
  }
});

test("the default color is electric blue", () => {
  assert.match(source, /defaultVariants:\s*\{[^}]*color: "electric-blue"/);
});

// The focus outline, the touch target and the disabled look of the button, by class.
const shared = [
  "focus-visible:outline-(length:--line-strong)",
  "focus-visible:outline-offset-focus",
  "outline-focus",
  "pointer-coarse:after:absolute",
  "pointer-coarse:after:top-1/2",
  "pointer-coarse:after:left-1/2",
  "pointer-coarse:after:size-full",
  "pointer-coarse:after:min-h-11",
  "pointer-coarse:after:min-w-11",
  "pointer-coarse:after:-translate-1/2",
  "data-disabled:pointer-events-none",
  "data-disabled:opacity-50",
];

test("the switch has the focus outline, the touch target and the disabled look of the button", () => {
  const buttonBase = baseOf(button);
  for (const name of shared) {
    assert.ok(classes.includes(name), name);
    assert.ok(buttonBase.split(" ").includes(name), `the button has ${name}`);
  }
});

test("off, the line is the ink of its color, and under the pointer the ground takes that ink at its wash", () => {
  for (const name of [
    "data-unchecked:border-(color:--switch-ink)",
    "data-unchecked:bg-transparent",
    "data-unchecked:hover:border-(color:--switch-ink)",
    `data-unchecked:hover:bg-(color:--switch-ink)/${keyForShare(measures.wash)}`,
  ]) {
    assert.ok(classes.includes(name), name);
  }
  assert.doesNotMatch(names, /frame-ink/);
});

// The owner's rule of 2026-12-07: a control in an error takes the error theme whole, and
// never half of it. The fault this names: an error turned only the line, so a switch that was on
// stood in two colors.
test("in an error the control takes the error theme whole, on or off, and never half of it", () => {
  for (const when of ["aria-invalid", "data-invalid"]) {
    for (const name of ["fill", "fill-ink", "fill-strong", "ink"]) {
      const expected = `${when}:[--switch-${name}:var(--role-error-${name})]`;
      assert.ok(base.split(" ").includes(expected), expected);
    }
  }
  // Nothing draws the error by itself. Every class reads the four values, so no part of the
  // control can keep its own color.
  assert.ok(!classes.some((name) => /(?:border|bg|text)-error-/.test(name)));
});

test("the mark of an error is read on its fill and under the pointer, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`).hex;
    for (const field of ["error-fill", "error-fill-strong"]) {
      const ratio = contrastRatio(role("error-fill-ink"), role(field));
      assert.ok(ratio >= 4.5, `${theme} ${field}: ${ratio.toFixed(2)}`);
    }
  }
});

// The thumb reads its color from the switch around it, so it follows in an error with no
// class of its own.
test("the thumb has no class for an error: it reads the values of the switch", () => {
  assert.ok(!thumb.includes("error"));
  assert.ok(!base.split(" ").includes("group/switch"));
});

test("a control that is on has the ink of its color for its line, and its fill and strong fill for the field", () => {
  for (const name of [
    "data-checked:border-(color:--switch-ink)",
    "data-checked:bg-(color:--switch-fill)",
    "data-checked:hover:border-(color:--switch-ink)",
    "data-checked:hover:bg-(color:--switch-fill-strong)",
  ]) {
    assert.ok(classes.includes(name), name);
  }
});

test("the track and the thumb are the measures, read from the classes", () => {
  const track = base.split(" ");
  assert.ok(track.includes(`w-${measures.width / measures.unit}`));
  assert.ok(track.includes(`h-${measures.height / measures.unit}`));
  // The track is a pill, by the token of the pill, as on the badge and the toggle group.
  assert.ok(track.includes("rounded-pill"));
  assert.ok(!track.includes("rounded-full"));
  assert.ok(
    thumb.split(" ").includes(`size-${measures.thumb / measures.unit}`),
  );
  assert.ok(thumb.split(" ").includes("rounded-full"));
});

test("the room round the thumb and its travel leave both gaps equal, read from the classes", () => {
  const track = base.split(" ");
  const room = track.find((name) => /^p-[\d.]+$/.test(name));
  assert.equal(room, `p-${measures.room / measures.unit}`);
  assert.ok(track.includes("border"), "the track has a line");
  const travel = thumb
    .split(" ")
    .find((name) => name.startsWith("data-checked:translate-x-"));
  assert.equal(
    travel,
    `data-checked:translate-x-${measures.travel / measures.unit}`,
  );
  assert.ok(thumb.split(" ").includes("data-unchecked:translate-x-0"));
  // What is inside the line is the thumb, its travel and the room on each side.
  assert.equal(
    measures.width - 2 * measures.line,
    measures.thumb + measures.travel + 2 * measures.room,
  );
});

test("the thumb is the ink of its color off and the ink of the fill on, and stays still for reduced motion", () => {
  for (const name of [
    "data-unchecked:bg-(color:--switch-ink)",
    "data-checked:bg-(color:--switch-fill-ink)",
    "motion-reduce:transition-none",
  ]) {
    assert.ok(thumb.split(" ").includes(name), name);
  }
  assert.ok(!thumb.split(" ").includes("data-unchecked:bg-muted-ink"));
});

// What the mark stands on is the fill, and under the pointer the strong fill. The pair of each
// color is the pair `contrast.test.ts` already holds for the button (the ink of the fill on the
// fill and on the strong fill), because the roles are the same, as the test above shows. It is
// measured here again from the tokens, so a change to a role of the switch alone is caught.
const floor = 4.5;

// The inks that stay the same in every theme stand on their own field, not on the ground.
const standingField: Record<string, string> = {
  "dark-ink": "light-ink",
  "light-ink": "dark-ink",
};

test("the touch target and the motion are the measures, read from the classes", () => {
  assert.ok(
    classes.includes(
      `pointer-coarse:after:min-h-${measures.touch / measures.unit}`,
    ),
  );
  assert.ok(
    classes.includes(
      `pointer-coarse:after:min-w-${measures.touch / measures.unit}`,
    ),
  );
  assert.ok(classes.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
});

test("the line of every color, off and on, reaches three to one against the ground it stands on, in both themes", () => {
  // `dark-ink` and `light-ink` are made for a color field, so they are measured on that field.
  for (const theme of themes) {
    const document = themeDocument(theme);
    for (const key of colorKeys) {
      const roles = own.get(key) ?? {};
      const field = resolveColor(
        document,
        `role.${standingField[key] ?? "ground"}`,
      ).hex;
      const line = resolveColor(document, `role.${roles.ink ?? ""}`).hex;
      const ratio = contrastRatio(line, field);
      assert.ok(ratio >= 3, `${theme} ${key}: ${ratio.toFixed(2)}`);
      // Under the pointer the ground takes the ink at its wash, and the line must still stand out.
      const washed = contrastRatio(
        line,
        mixOnto(line, field, measures.wash / 100),
      );
      assert.ok(washed >= 3, `${theme} ${key} washed: ${washed.toFixed(2)}`);
    }
  }
});

test("the mark of every color reaches AA on its fill and on its strong fill, in both themes", () => {
  let count = 0;
  for (const theme of themes) {
    const document = themeDocument(theme);
    for (const key of colorKeys) {
      const roles = own.get(key) ?? {};
      const hex = function hex(role: string | undefined) {
        return resolveColor(document, `role.${role ?? ""}`).hex;
      };
      for (const field of ["fill", "fill-strong"]) {
        count += 1;
        const ratio = contrastRatio(hex(roles["fill-ink"]), hex(roles[field]));
        assert.ok(
          ratio >= floor,
          `${theme} ${key} on ${field}: ${ratio.toFixed(2)}`,
        );
      }
    }
  }
  assert.equal(count, themes.length * 7 * 2);
});

test("the line of an error reaches three to one against the ground, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const error = resolveColor(document, "role.error-ink").hex;
    const status = contrastRatio(error, ground);
    assert.ok(status >= 3, `${theme} error: ${status.toFixed(2)}`);
  }
});
