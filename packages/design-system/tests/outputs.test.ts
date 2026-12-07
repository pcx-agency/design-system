import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  outputs,
  packageRoot,
  roleNames,
  themeDocument,
  themes,
} from "../source/outputs.ts";
import { parseTokenFile, resolveColor } from "../source/tokens.ts";

test("the generated files are not stale", () => {
  for (const [path, text] of outputs()) {
    const onDisk = readFileSync(new URL(path, packageRoot), "utf8");
    assert.equal(onDisk, text, `${path} is stale. Run \`pnpm generate\`.`);
  }
});

test("both themes define the same roles, and every role resolves", () => {
  const names = themes.map((theme) =>
    Object.keys(
      parseTokenFile(new URL(`tokens/theme-${theme}.tokens.json`, packageRoot))
        .role as object,
    ).filter((name) => !name.startsWith("$")),
  );
  assert.deepEqual(names[0], names[1]);
  for (const theme of themes) {
    const document = themeDocument(theme);
    for (const role of roleNames()) {
      const color = resolveColor(document, `role.${role}`);
      assert.ok(color.alpha > 0 && color.alpha <= 1, `${theme} ${role}`);
    }
  }
});

test("the roles the brief names are all there", () => {
  const expected = [
    "ground",
    "ink",
    "soft-ink",
    "muted-ink",
    "line",
    "strong-line",
    "margin-fill",
    "hatch",
    "frame-ink",
    "field-line",
    "error-ink",
    "error-fill",
    "error-fill-strong",
    "error-fill-ink",
    "ring",
    "focus",
    "selection",
    "brand-field",
    "action",
    "highlight",
    "accent",
  ];
  const names = roleNames();
  for (const role of expected) {
    assert.ok(names.includes(role), role);
  }
});

test("token names keep to the format: no braces, no periods, no leading dollar", () => {
  const visit = function visit(
    group: Record<string, unknown>,
    trail: string,
  ): void {
    for (const [name, value] of Object.entries(group)) {
      if (name.startsWith("$")) {
        continue;
      }
      assert.doesNotMatch(name, /[{}.]/, `${trail}${name}`);
      if (typeof value === "object" && value !== null) {
        visit(value as Record<string, unknown>, `${trail}${name}.`);
      }
    }
  };
  for (const file of [
    "color",
    "slate",
    "theme-dark",
    "theme-light",
    "typography",
    "layout",
    "tailwind",
  ]) {
    visit(
      parseTokenFile(new URL(`tokens/${file}.tokens.json`, packageRoot)),
      `${file}: `,
    );
  }
});
