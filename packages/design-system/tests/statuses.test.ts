import assert from "node:assert/strict";
import { test } from "node:test";

import { contrastRatio, mixOnto, wcagLevel } from "../source/color-math.ts";
import {
  colorData,
  roleNames,
  themeCss,
  themeDocument,
  themes,
} from "../source/outputs.ts";
import { nameForStatus, statusWash, statuses } from "../source/statuses.ts";
import { aliasTarget, resolveColor, tokenAt } from "../source/tokens.ts";

const floor = 4.5;

// The colors the owner picked on 2026-12-07, on the sample named B.
const picked: Record<string, string> = {
  error: "digital-pink",
  warning: "innovation-yellow",
  success: "deep-tech-purple",
  note: "electric-blue",
};

test("the statuses are the four the owner picked colors for", () => {
  assert.deepEqual(
    statuses.map((status) => status.key),
    Object.keys(picked),
  );
});

// A part says the word of a status by its key, and the word is the name the list holds.
test("the word of every status is its name", () => {
  for (const status of statuses) {
    assert.equal(nameForStatus(status.key), status.name);
  }
});

test("every status has a role in each theme, an alias of the ink of its color", () => {
  const names = roleNames();
  for (const status of statuses) {
    const role = `${status.key}-ink`;
    assert.ok(names.includes(role), role);
    for (const theme of themes) {
      const token = tokenAt(themeDocument(theme), `role.${role}`);
      assert.equal(
        aliasTarget(token.$value),
        `role.${picked[status.key]}-ink`,
        `${theme} ${role}`,
      );
    }
  }
});

test("no two statuses take the same color", () => {
  const colors = colorData().statuses.map((status) => status.color.key);
  assert.equal(new Set(colors).size, colors.length);
});

// A success in a field must never look like the focus outline, which is Electric Blue. A note
// may take Electric Blue: it never marks a field that was filled in right.
test("a success never takes the color of the focus outline", () => {
  const success = colorData().statuses.find(
    (status) => status.key === "success",
  );
  assert.notEqual(success?.color.key, "electric-blue");
});

test("the letters of a status reach AA on the ground and on their own wash, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground");
    for (const status of statuses) {
      const ink = resolveColor(document, `role.${status.key}-ink`);
      assert.equal(ink.alpha, 1, `${theme} ${status.key} is opaque`);
      for (const strength of [0, statusWash]) {
        const behind = mixOnto(ink.hex, ground.hex, strength);
        const ratio = contrastRatio(ink.hex, behind);
        assert.ok(
          ratio >= floor,
          `${theme} ${status.key} on a wash of ${strength}: ${ratio.toFixed(2)}`,
        );
      }
    }
  }
});

test("the published level of a status is computed from the tokens, on its wash", () => {
  for (const status of colorData().statuses) {
    for (const theme of themes) {
      const document = themeDocument(theme);
      const ground = resolveColor(document, "role.ground").hex;
      const ink = resolveColor(document, `role.${status.role}`).hex;
      const ratio = Math.min(
        contrastRatio(ink, ground),
        contrastRatio(ink, mixOnto(ink, ground, statusWash)),
      );
      assert.equal(
        status.levels[theme],
        wcagLevel(ratio),
        `${theme} ${status.key}`,
      );
      assert.notEqual(status.levels[theme], "Fail", `${theme} ${status.key}`);
    }
  }
});

// The owner ruled on 2026-12-07 that a warning in the light theme follows the rule of every
// other status, though its ink there is a brown. So the wash is one strength, with no
// exception, and the theme names no second color for the field of a status.
test("the field of every status is its ink at one strength, with no exception", () => {
  const strength = Math.round(statusWash * 100);
  assert.equal(strength, 10);
  for (const status of colorData().statuses) {
    assert.equal(status.utilities.wash, `bg-${status.role}/${strength}`);
    assert.equal(status.utilities.ink, `text-${status.role}`);
    assert.equal(status.utilities.line, `border-${status.role}`);
  }
  assert.doesNotMatch(themeCss(), /--role-[a-z]+-wash/);
});

test("the theme names a color utility for every status", () => {
  const css = themeCss();
  for (const status of statuses) {
    assert.ok(
      css.includes(`--color-${status.key}-ink: var(--role-${status.key}-ink);`),
      status.key,
    );
  }
});
