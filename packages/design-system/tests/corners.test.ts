import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { compile } from "tailwindcss";

import { cornerSides, layoutDocument, radii } from "../source/layout.ts";
import { themeCss } from "../source/outputs.ts";

// The radius of a continuous corner grows where the browser draws a squircle. Tailwind makes
// the utility of every side and single corner from that radius, so each of them takes the
// shape too. Without it the corner is drawn round at the larger radius, almost twice as round
// as the whole corner beside it.

const corners = radii(layoutDocument());
const continuous = corners
  .filter((corner) => corner.isContinuous)
  .map((corner) => corner.key);
const round = corners
  .filter((corner) => !corner.isContinuous)
  .map((corner) => corner.key);

const shape = "corner-shape: squircle";

// Everything Tailwind declares for a class with no variant, over all the rules it writes.
const declarationsOf = function declarationsOf(css: string, name: string) {
  return [...css.matchAll(new RegExp(`\\.${name}\\s*\\{([^}]*)\\}`, "g"))]
    .map(([, declarations = ""]) => declarations)
    .join("");
};

test("Tailwind rounds every side the corners name, and each takes the shape with the radius", async () => {
  assert.ok(continuous.length > 0);
  const namesOf = function namesOf(keys: readonly string[]) {
    return keys.flatMap((key) =>
      cornerSides.map((side) => `rounded-${side}-${key}`),
    );
  };
  // The theme as a website compiles it, with the classes as the only source.
  const compiler = await compile(`${themeCss()}\n@tailwind utilities;`);
  const css = compiler.build([...namesOf(continuous), ...namesOf(round)]);
  for (const name of namesOf(continuous)) {
    const declarations = declarationsOf(css, name);
    assert.ok(declarations.includes("-radius:"), `Tailwind makes no ${name}`);
    assert.ok(declarations.includes(shape), `${name} has no shape`);
  }
  // A corner that isn't continuous keeps its round shape on a side too.
  for (const name of namesOf(round)) {
    const declarations = declarationsOf(css, name);
    assert.ok(declarations.includes("-radius:"), `Tailwind makes no ${name}`);
    assert.ok(!declarations.includes("corner-shape"), `${name} has a shape`);
  }
});

const packageDirectory = fileURLToPath(new URL("../", import.meta.url));
const websiteDirectory = path.join(packageDirectory, "../../apps/guidelines");

// Where a class is written by hand: the parts and the stylesheets of the package, and the pages
// and the components of the website.
const folders = [
  path.join(packageDirectory, "source"),
  path.join(websiteDirectory, "app"),
  path.join(websiteDirectory, "components"),
];

const files = folders.flatMap((folder) =>
  readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(?:tsx?|css)$/.test(entry.name))
    .map((entry) => path.join(entry.parentPath, entry.name)),
);

// The texts of a file where classes stand, each as its words: every quoted text and template
// of a script, and a stylesheet whole. Comments are left out, so a class that a sentence only
// names is not counted.
const classTextsOf = function classTextsOf(file: string): string[][] {
  const code = readFileSync(file, "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
  const texts = file.endsWith(".css")
    ? [code]
    : [...code.matchAll(/"([^"\n]*)"|`([^`]*)`/g)].map(
        ([, plain, template]) => plain ?? template ?? "",
      );
  return texts.map((text) => text.split(/\s+/));
};

// A class that rounds one side or one corner: its variants, the side, and what rounds it.
const patternForSide =
  /^(?<variants>.*:)?rounded-(?<side>[a-z]+)-(?<value>.+?)!?$/;

// A value typed in a class, in brackets, that reads the radius of a continuous corner.
const readsContinuous = function readsContinuous(value: string) {
  return (
    /^[[(]/.test(value) &&
    continuous.some((key) => value.includes(`--radius-${key}`))
  );
};

test("every corner on one side that a part or a page uses takes the shape of the whole corner", () => {
  const css = themeCss();
  const found = new Set<string>();
  for (const file of files) {
    const place = path.relative(path.join(packageDirectory, "../.."), file);
    for (const words of classTextsOf(file)) {
      for (const word of words) {
        const {
          variants = "",
          side,
          value,
        } = patternForSide.exec(word)?.groups ?? {};
        if (side === undefined || value === undefined) continue;
        if (continuous.includes(value)) {
          // The name of a continuous corner: the theme adds the shape to Tailwind's utility.
          const name = `rounded-${side}-${value}`;
          found.add(name);
          assert.ok(
            css.includes(`@utility ${name} {\n  ${shape};\n}`),
            `${place}: the theme gives ${name} no shape`,
          );
        } else if (readsContinuous(value)) {
          // A value of its own from the radius: the shape stands beside it, in the same state.
          found.add(word);
          assert.ok(
            words.includes(`${variants}[corner-shape:squircle]`),
            `${place}: ${word} has no shape beside it`,
          );
        }
      }
    }
  }
  // The Sheet and the Drawer round the two ends of the edge that faces the page.
  for (const side of ["t", "r", "b", "l"]) {
    assert.ok(found.has(`rounded-${side}-control`), `rounded-${side}-control`);
  }
});
