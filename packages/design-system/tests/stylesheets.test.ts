import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

// The stylesheet of the components opens with the stylesheets a website imports before it. A
// part may use a utility of the package only where that list names the stylesheet that defines
// it, or a website that follows the list gets the part without it.

const read = function read(path: string) {
  return readFileSync(new URL(path, import.meta.url), "utf8");
};

// The opening comment of the stylesheet of the components, where the list stands.
const [instruction = ""] =
  /^\/\*[\s\S]*?\*\//.exec(read("../source/components.css")) ?? [];

// Each stylesheet of the package by the name a website imports it by, and where it is.
const stylesheets = new Map([
  ["theme.css", "../generated/theme.css"],
  ["fonts.css", "../source/fonts.css"],
  ["devices.css", "../source/devices.css"],
]);

// The stylesheets the list names, in the order it first names them.
const named = [
  ...new Set(
    [...instruction.matchAll(/\b(tailwindcss|[\w-]+\.css)\b/g)].map(
      ([, name = ""]) => name,
    ),
  ),
].filter((name) => name !== "components.css");

// The words of every string in the part files, where their classes stand. Comments are left
// out, so a word that only names a utility in a sentence is not counted.
const folder = new URL("../source/components/", import.meta.url);
const words = new Set(
  readdirSync(folder)
    .filter((name) => /\.tsx?$/.test(name))
    .map((name) => readFileSync(new URL(name, folder), "utf8"))
    .map((code) =>
      code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, ""),
    )
    .flatMap((code) => [...code.matchAll(/"([^"\n]*)"|`([^`]*)`/g)])
    .flatMap(([, plain, template]) => (plain ?? template ?? "").split(/\s+/))
    // A utility after its variants, such as `data-number:numeral`.
    .map((word) => word.split(":").at(-1) ?? ""),
);

test("the list names every stylesheet a website imports, in the order the website does", () => {
  assert.deepEqual(named, [
    "tailwindcss",
    "theme.css",
    "fonts.css",
    "devices.css",
  ]);
  const imports = [
    ...read("../../../apps/guidelines/app/globals.css").matchAll(
      /@import "(?:@pcx\.agency\/design-system\/)?([^"]+)";/g,
    ),
  ].map(([, name = ""]) => name);
  assert.deepEqual(imports, [...named, "components.css"]);
});

test("every utility of the package that a part uses is in a stylesheet the list names", () => {
  let used = 0;
  for (const [name, path] of stylesheets) {
    for (const [, utility = ""] of read(path).matchAll(
      /@utility ([\w-]+(?:-\*)?)/g,
    )) {
      const pattern = new RegExp(`^${utility.replace("-*", "-[\\w-]+")}$`);
      const isUsed = [...words].some((word) => pattern.test(word));
      if (!isUsed) continue;
      used += 1;
      assert.ok(
        named.includes(name),
        `a part uses ${utility}, from ${name}, which the list doesn't name`,
      );
    }
  }
  // The Table and the Item use `numeral` and `dash-between`, from devices.css.
  assert.ok(words.has("numeral") && words.has("dash-between"));
  assert.ok(used > 2, `only ${String(used)} utilities found`);
});
