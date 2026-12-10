import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { radioGroupMeasures as measures } from "../source/components/radio-group-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the radio group, read from its source: a test can't run the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}.tsx`, import.meta.url),
    "utf8",
  );
};
const source = read("radio-group");
const button = read("button");

// The first argument of the first `cva` call, and the classes of a named constant.
const [, base = ""] = /cva\(\s*"([^"]+)"/.exec(source) ?? [];
const [, item = ""] = /radioItemClasses =\s*\n?\s*"([^"]+)"/.exec(source) ?? [];
const names = [...base.split(" "), ...item.split(" ")].join(" ");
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

const own = rolesOf(source, "radio");
const buttonRoles = rolesOf(button, "button");

test("the radio group has the seven colors of the button, each with a fill, a strong fill, the ink of the fill and its own ink", () => {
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

test("each color of the radio group takes the roles the button names for it", () => {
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
  "focus-visible:outline-offset-3",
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

test("the radio group has the focus outline, the touch target and the disabled look of the button", () => {
  const [, buttonBase = ""] = /cva\(\s*"([^"]+)"/.exec(button) ?? [];
  for (const name of shared) {
    assert.ok(classes.includes(name), name);
    assert.ok(buttonBase.split(" ").includes(name), `the button has ${name}`);
  }
});

test("off, the line is the ink of its color, and under the pointer the ground takes that ink at its wash", () => {
  for (const name of [
    "data-unchecked:border-(color:--radio-ink)",
    "data-unchecked:bg-transparent",
    "data-unchecked:hover:border-(color:--radio-ink)",
    `data-unchecked:hover:bg-(color:--radio-ink)/${measures.wash}`,
  ]) {
    assert.ok(classes.includes(name), name);
  }
  assert.doesNotMatch(names, /frame-ink/);
});

// The owner's rule of 2026-12-07: a control in an error takes the error theme whole, and
// never half of it. The fault this names: an error turned only the line, so a circle that was on
// stood in two colors.
test("in an error the control takes the error theme whole, on or off, and never half of it", () => {
  for (const when of ["data-invalid", "in-aria-invalid"]) {
    for (const name of ["fill", "fill-ink", "fill-strong", "ink"]) {
      const expected = `${when}:[--radio-${name}:var(--role-error-${name})]`;
      assert.ok(item.split(" ").includes(expected), expected);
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

test("a control that is on has the ink of its color for its line, and its fill and strong fill for the field", () => {
  for (const name of [
    "data-checked:border-(color:--radio-ink)",
    "data-checked:bg-(color:--radio-fill)",
    "data-checked:hover:border-(color:--radio-ink)",
    "data-checked:hover:bg-(color:--radio-fill-strong)",
  ]) {
    assert.ok(classes.includes(name), name);
  }
});

test("an item is a circle with a dot in the ink of its fill, both read from the classes", () => {
  assert.ok(classes.includes(`size-${measures.circle / measures.unit}`));
  assert.ok(classes.includes("rounded-full"));
  assert.ok(
    source.includes(
      `size-${measures.dot / measures.unit} rounded-full bg-(color:--radio-fill-ink)`,
    ),
  );
});

test("a group is a column with its gap between its items, and a row when it is horizontal", () => {
  const [, group = ""] = /cva\(\s*"([^"]+)"/.exec(source) ?? [];
  assert.ok(group.split(" ").includes(`gap-${measures.gap / measures.unit}`));
  assert.match(source, /vertical: "flex-col"/);
  assert.match(source, /horizontal: "flex-row/);
  assert.match(source, /orientation: "vertical"/);
});

test("the group sets the variables and the item reads them, setting its own only in an error", () => {
  const inError = item.split(" ").filter((name) => name.includes("[--radio-"));
  assert.equal(inError.length, 8);
  for (const name of inError) {
    assert.match(name, /^(?:data-invalid|in-aria-invalid):\[--radio-/, name);
  }
  assert.match(source, /\[--radio-fill:var\(--role-/);
});

// What the mark stands on is the fill, and under the pointer the strong fill. The pair of each
// color is the pair `contrast.test.ts` already holds for the button (the ink of the fill on the
// fill and on the strong fill), because the roles are the same, as the test above shows. It is
// measured here again from the tokens, so a change to a role of the radio group alone is caught.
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

test("the measures count the exported parts", () => {
  assert.equal(
    (source.match(/^export const [A-Z]\w* = function/gm) ?? []).length,
    measures.parts,
  );
});
