import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

// Every file of a part is read from the folder, so a new part is held to the same rules on the
// day it is added. The comments are cut away first, so a note about a rule is not a breach.
const folder = new URL("../source/components/", import.meta.url);

// The classes that the layers share stand in `layer.ts`, and are held to the same rules.
const files = readdirSync(folder)
  .filter((name) => name.endsWith(".tsx") || name === "layer.ts")
  .map((name) => ({
    name,
    code: readFileSync(new URL(name, folder), "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/^\s*\/\/.*$/gm, ""),
  }));

// The text of a class starts after a space, a quote or the colon of a variant.
const classStart = "(?:^|[\\s\"'`:!(\\[])";

// Each match of a pattern in each file, as a line that names the file and the text.
const found = function found(pattern: RegExp): string[] {
  const global = new RegExp(
    pattern.source,
    `${pattern.flags.replace("g", "")}g`,
  );
  return files.flatMap(({ name, code }) =>
    [...code.matchAll(global)].map((match) => `${name}: ${match[0].trim()}`),
  );
};

// The quoted strings of a file, where the classes of a look stand.
const strings = function strings(code: string): string[] {
  return [...code.matchAll(/"([^"\n]*)"|`([^`]*)`/g)].map(
    (match) => match[1] ?? match[2] ?? "",
  );
};

const palette = [
  "slate",
  "gray",
  "zinc",
  "neutral",
  "stone",
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
  "deep-tech-purple",
  "electric-blue",
  "digital-pink",
  "innovation-yellow",
];

test("the folder holds files of parts to check", () => {
  assert.ok(files.length > 0, "no .tsx file was found in the folder");
});

test("no part has a gradient, a glow or a shadow in its classes", () => {
  const classes = new RegExp(
    `${classStart}(?:shadow(?=[\\s"'\`-]|$)|shadow-|drop-shadow|bg-gradient|bg-linear|bg-radial|bg-conic|(?:from|via|to)-[a-z(\\[#]|blur(?=[\\s"'\`-]|$))\\S*`,
  );
  assert.deepEqual(found(classes), []);
});

test("no part types a gradient or a shadow as a value", () => {
  assert.deepEqual(
    found(/linear-gradient\(|radial-gradient\(|conic-gradient\(|box-shadow/),
    [],
  );
});

test("no part types a color", () => {
  const hex = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/i;
  const functions = /\b(?:rgba?|hsla?|oklch|oklab|lab)\(/;
  assert.deepEqual(found(hex), []);
  assert.deepEqual(found(functions), []);
});

test("no part retypes a color of the Tailwind palette", () => {
  const shade = new RegExp(
    `(?:^|[^a-z])(?:${palette.join("|")})-(?:50|[1-9]00|950)(?!\\d)`,
  );
  assert.deepEqual(found(shade), []);
});

test("no part imports an icon library or a class merge helper", () => {
  assert.deepEqual(found(/["']lucide-react["']/), []);
  assert.deepEqual(found(/import\s+(?:cn\b|\{[^}]*\bcn\b[^}]*\})/), []);
});

// A file that sets a width or a color for the focus outline must use the strong line and the focus
// role, and a file that only sets an offset passes, because it takes both from a base it imports.
test("every focus outline takes the strong line and the focus color", () => {
  const breaches = files.flatMap(({ name, code }) => {
    const sets = strings(code).filter((text) =>
      text
        .split(/\s+/)
        .some(
          (token) =>
            token.includes("focus-visible:outline") &&
            !/focus-visible:-?outline-offset/.test(token),
        ),
    );
    if (sets.length === 0) {
      return [];
    }
    const hasBoth = (text: string) =>
      text.includes("outline-(length:--line-strong)") &&
      text.includes("outline-focus");
    return sets
      .filter((text) => !hasBoth(text))
      .map((text) => `${name}: ${text}`);
  });
  assert.deepEqual(breaches, []);
});

// A part animates its colors, and the color of an outline is one of them. So the focus color
// is named at all times, and only the line waits for the focus. Named only on focus, the
// outline would start as the ink of the letters and fade to the focus color.
test("no part names the color of its focus outline only on focus", () => {
  assert.deepEqual(found(/focus-visible:outline-focus\S*/), []);
  const breaches = files.flatMap(({ name, code }) =>
    strings(code)
      .filter((text) => text.includes("focus-visible:outline-(length:"))
      .filter((text) => !text.split(/\s+/).includes("outline-focus"))
      .map((text) => `${name}: ${text}`),
  );
  assert.deepEqual(breaches, []);
});

test("every disabled look takes no pointer events and half opacity", () => {
  const breaches = files.flatMap(({ name, code }) =>
    strings(code)
      .filter((text) => text.includes("data-disabled:"))
      .filter(
        (text) =>
          !text.includes("data-disabled:pointer-events-none") ||
          !text.includes("data-disabled:opacity-50"),
      )
      .map((text) => `${name}: ${text}`),
  );
  assert.deepEqual(breaches, []);
});

test("every part is a named function expression", () => {
  assert.deepEqual(found(/^\s*export\s+default\b/m), []);
  assert.deepEqual(found(/^\s*export\s+(?:async\s+)?function\b/m), []);
});
