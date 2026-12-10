import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

// The marks of the package, read from their source: a test can't run the component itself.
// Comments are cut away, so a note about a rule is not a breach.
const source = readFileSync(
  new URL("../source/components/icons.tsx", import.meta.url),
  "utf8",
);
const code = source.replace(/^\s*\/\/.*$/gm, "");

// Every file of code the package ships or runs, by its path from the package.
const codeFiles = ["source", "scripts"].flatMap((folder) =>
  readdirSync(new URL(`../${folder}/`, import.meta.url), {
    recursive: true,
  })
    .map(String)
    .filter((name) => /\.tsx?$/.test(name))
    .map((name) => `${folder}/${name}`),
);

// Each mark, with the Lucide icon it draws and the props it draws it with.
const marks = [
  ...code.matchAll(
    /^export const (Icon\w+) = function \1\(props: IconProps\) \{\s*return \(?\s*<(\w+)\s+\{\.\.\.propsFrom\((\w+), props\)\}/gm,
  ),
].map(([, name = "", icon = "", props = ""]) => ({ name, icon, props }));

test("the file of the marks is the one file of the package that imports Lucide", () => {
  assert.ok(codeFiles.includes("source/components/icons.tsx"));
  assert.deepEqual(
    codeFiles.filter((file) =>
      /from\s+["']lucide-react(?:\/[^"']*)?["']/.test(
        readFileSync(new URL(`../${file}`, import.meta.url), "utf8"),
      ),
    ),
    ["source/components/icons.tsx"],
  );
});

test("a part takes its marks only from the file of the marks", () => {
  const breaches = codeFiles
    .filter((file) => file !== "source/components/icons.tsx")
    .flatMap((file) =>
      [
        ...readFileSync(
          new URL(`../${file}`, import.meta.url),
          "utf8",
        ).matchAll(/import\s*\{([^}]*)\}\s*from\s*["']([^"']+)["']/g),
      ]
        .filter(([, names = ""]) => /\bIcon[A-Z]\w*/.test(names))
        .filter(([, , from = ""]) => from !== "./icons.tsx")
        .map(([, , from = ""]) => `${file}: takes a mark from ${from}`),
    );
  assert.deepEqual(breaches, []);
});

test("the file of the marks holds no drawing of its own", () => {
  assert.doesNotMatch(
    code,
    /<(?:svg|path|circle|line|rect|polyline|polygon|ellipse|g|use|defs)\b/,
  );
  assert.doesNotMatch(code, /\b(?:d|points|viewBox)=|"viewBox"|"d":/);
});

test("every mark the parts name is still exported, with its type of props", () => {
  assert.match(
    code,
    /^export type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;/m,
  );
  assert.deepEqual(
    [...code.matchAll(/^export const (\w+) =/gm)].map(([, name]) => name),
    [
      "IconCheck",
      "IconChevron",
      "IconClose",
      "IconMore",
      "IconSearch",
      "IconPanel",
      "IconCalendar",
      "IconNewPage",
      "IconShare",
      "IconExport",
      "IconInvite",
      "IconSettings",
      "IconGlobe",
      "IconBag",
      "IconFile",
      "IconPicture",
      "IconError",
      "IconWarning",
      "IconSuccess",
      "IconNote",
      "IconSignError",
      "IconSignWarning",
      "IconSignSuccess",
      "IconSignNote",
      "IconKeyCommand",
      "IconKeyShift",
      "IconKeyOption",
      "IconKeyControl",
      "IconKeyEnter",
      "IconKeyBackspace",
      "IconKeyTab",
      "IconKeyEscape",
      "IconKeyUp",
      "IconKeyDown",
      "IconKeyLeft",
      "IconKeyRight",
    ],
  );
  // Every one of them is a Lucide icon on the props of the set, and none takes more after them.
  assert.equal(marks.length, 36);
});

// The set draws a line of 1.5 on a grid of 16. A Lucide icon stands on a grid of 24, so a mark
// takes the set's line scaled to that grid, and the line scales with the size of the mark.
test("every mark draws the line of the set, in the current color, with round ends, hidden", () => {
  assert.match(code, /const strokeInSet = 1\.5;/);
  assert.match(code, /const sizeInSet = 16;/);
  assert.match(code, /const lucideSize = 24;/);
  assert.match(code, /"size": sizeInSet,/);
  assert.match(code, /"stroke": "currentColor",/);
  assert.match(
    code,
    /"strokeWidth": \(strokeInSet \* lucideSize\) \/ sizeInSet,/,
  );
  assert.match(code, /"strokeLinecap": "round",/);
  assert.match(code, /"strokeLinejoin": "round",/);
  assert.match(code, /"aria-hidden": true,/);
  // A line the part passes is on the grid of 16 too, and is scaled as the set's own line is.
  assert.match(
    code,
    /strokeWidth: \(Number\(strokeWidth\) \* lucideSize\) \/ sizeInSet,/,
  );
  // The line scales with the size, so no mark draws a line of fixed pixels.
  assert.doesNotMatch(code, /absoluteStrokeWidth/);
  // Only the signs of a status, alone in a tile, draw the heavier line.
  assert.deepEqual(
    marks.filter(({ props }) => props !== "propsMark").map(({ name }) => name),
    ["IconSignError", "IconSignWarning", "IconSignSuccess", "IconSignNote"],
  );
  assert.ok(marks.every(({ props }) => /^props(?:Mark|Sign)$/.test(props)));
});

// The marks of a status tell themselves apart by their sign, and no status is a triangle.
test("the marks of a status are four different icons, and none of them is a triangle", () => {
  const statuses = marks.filter(({ name }) =>
    /^Icon(?:Sign)?(?:Error|Warning|Success|Note)$/.test(name),
  );
  assert.equal(statuses.length, 8);
  for (const { name, icon } of statuses) {
    assert.doesNotMatch(icon, /Triangle|Octagon/, name);
  }
  const circled = statuses.filter(({ name }) => !name.startsWith("IconSign"));
  assert.equal(new Set(circled.map(({ icon }) => icon)).size, 4);
  assert.ok(circled.every(({ icon }) => /^Lucide(?:Circle|Info)/.test(icon)));
  // The sign of a note is the mark of exclamation turned over, so it reads as an i, and it is
  // the one sign drawn on the icon of another.
  const signs = statuses.filter(({ name }) => name.startsWith("IconSign"));
  assert.deepEqual(
    signs.map(({ icon }) => icon),
    [
      "LucideX",
      "LucideExclamationMark",
      "LucideCheck",
      "LucideExclamationMark",
    ],
  );
  assert.match(code, /style=\{\{ rotate: "180deg", \.\.\.props\.style \}\}/);
});
