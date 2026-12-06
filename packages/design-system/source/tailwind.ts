// What this package reads from the installed tailwindcss package, so Tailwind's own values are
// never typed here: its version, its unit of space and its corners.

import { readFileSync } from "node:fs";

const packageRoot = new URL("../", import.meta.url);

// Tailwind writes its lengths in rem. A rem is this many pixels at the browser's default size.
const pixelsInRem = 16;

export const tailwindcssVersion = function tailwindcssVersion(): string {
  const manifest = JSON.parse(
    readFileSync(
      new URL("node_modules/tailwindcss/package.json", packageRoot),
      "utf8",
    ),
  ) as { version: string };
  return manifest.version;
};

const themeText = function themeText(): string {
  return readFileSync(
    new URL("node_modules/tailwindcss/theme.css", packageRoot),
    "utf8",
  );
};

const pixelsFromRem = function pixelsFromRem(rem: string): number {
  return Number(rem) * pixelsInRem;
};

export type TailwindcssScales = {
  // The unit of space: one step of a utility such as p-2 or gap-4.
  unit: number;
  // The corners, by their step: md, 2xl and the others.
  radii: readonly (readonly [string, number])[];
};

export const tailwindcssScales =
  function tailwindcssScales(): TailwindcssScales {
    const text = themeText();
    const unit = /--spacing:\s*([\d.]+)rem;/.exec(text)?.[1];
    const radii = [
      ...text.matchAll(/--radius-([a-z\d]+):\s*([\d.]+)rem;/g),
    ].map((match) => [match[1] ?? "", pixelsFromRem(match[2] ?? "")] as const);
    if (unit === undefined || radii.length === 0) {
      throw new Error(
        "Tailwind's theme has no unit of space or no corners this script can read.",
      );
    }
    return { unit: pixelsFromRem(unit), radii };
  };
