import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import colors from "tailwindcss/colors";

import { hexFromOklch } from "../source/color-math.ts";
import { steps } from "../source/recipes.ts";

const packageDirectory = fileURLToPath(new URL("../", import.meta.url));
const websiteDirectory = path.join(packageDirectory, "../../apps/guidelines");

// Folders and files written by hand. Generated files are left out on purpose.
const writtenByHand = [
  path.join(packageDirectory, "source"),
  path.join(packageDirectory, "scripts"),
  path.join(packageDirectory, "tests"),
  path.join(packageDirectory, "tokens/theme-dark.tokens.json"),
  path.join(packageDirectory, "tokens/theme-light.tokens.json"),
  path.join(packageDirectory, "tokens/typography.tokens.json"),
  path.join(packageDirectory, "tokens/layout.tokens.json"),
  path.join(websiteDirectory, "app"),
  path.join(websiteDirectory, "components"),
];

const listFiles = function listFiles(entry: string): string[] {
  if (!existsSync(entry)) {
    return [];
  }
  if (statSync(entry).isFile()) {
    return [entry];
  }
  return readdirSync(entry).flatMap((name) =>
    listFiles(path.join(entry, name)),
  );
};

// Each Slate step in the forms it could be typed in: Tailwind's OKLCH numbers and the hex code.
const slateForms = steps.flatMap((step) => {
  const text = colors.slate[step];
  const numbers = /^oklch\((.+)\)$/.exec(text)?.[1] ?? text;
  const [lightness = "", chroma = "", hue = ""] = numbers.split(/\s+/);
  const oklch: [number, number, number] = [
    Number.parseFloat(lightness) / 100,
    Number(chroma),
    Number(hue),
  ];
  return [
    { step, form: numbers },
    { step, form: hue },
    { step, form: hexFromOklch(oklch) },
  ];
});

test("no Slate code is typed in a hand written file", () => {
  const files = writtenByHand.flatMap(listFiles);
  assert.ok(files.length > 0);
  for (const file of files) {
    const text = readFileSync(file, "utf8").toUpperCase();
    for (const { step, form } of slateForms) {
      assert.ok(
        !text.includes(form.toUpperCase()),
        `${path.relative(packageDirectory, file)} types Slate ${step}`,
      );
    }
  }
});
