// Writes the raw token files, the Tailwind CSS theme and the data module from the recipes,
// the installed tailwindcss package and the theme token files.

import { mkdirSync, writeFileSync } from "node:fs";

import { outputs, packageRoot } from "../source/outputs.ts";

for (const [path, text] of outputs()) {
  const target = new URL(path, packageRoot);
  mkdirSync(new URL(".", target), { recursive: true });
  writeFileSync(target, text);
  process.stdout.write(`Wrote ${path}\n`);
}
