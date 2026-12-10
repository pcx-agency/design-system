import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

// A server component of a Next app that imports a module with "use client" gets a reference to
// each export, not the export itself. It can render a component from there, but it can't call a
// function or read a value. So a client module exports components and types only, and the
// classes of a part, which a server may want to call, stand in a file of their own beside it.
const folder = new URL("../source/components/", import.meta.url);

// The code of a file, with its comments cut away.
const uncommented = function uncommented(name: string): string {
  return readFileSync(new URL(name, folder), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
};

const clientModules = readdirSync(folder)
  .filter((name) => /\.tsx?$/.test(name))
  .sort()
  .map((name) => ({ name, code: uncommented(name) }))
  .filter(({ code }) => /^\s*"use client";/.test(code));

// The names a file exports that are neither a component nor a type. A component is written
// `export const Name = function Name`, with a capital first letter.
const otherExports = function otherExports(code: string): string[] {
  const names: string[] = [];
  for (const match of code.matchAll(
    /^export\s+(?:const|let|var|function|class|enum|async\s+function)\s+(\w+)/gm,
  )) {
    const name = match[1] ?? "";
    const isComponent =
      /^[A-Z]/.test(name) &&
      new RegExp(`^export const ${name} = function ${name}\\b`, "m").test(code);
    if (!isComponent) names.push(name);
  }
  for (const match of code.matchAll(/^export\s*\{([^}]*)\}/gm)) {
    for (const entry of (match[1] ?? "").split(",")) {
      const text = entry.trim();
      if (text === "" || text.startsWith("type ")) continue;
      names.push(text.split(/\s+as\s+/).at(-1) ?? text);
    }
  }
  if (/^export\s+default\b/m.test(code)) names.push("default");
  return names;
};

// The client modules that still export something else, each with the names, waiting for a fix in
// their own part. Each is an open point. A record that no longer applies fails, so the list stays
// true.
const waiting: Record<string, string> = {
  "carousel.tsx": "useCarousel",
  "dialog.tsx": "classesForDialog DialogModality",
  "item.tsx": "itemMediaVariants",
  "resizable.tsx": "useResizableControls",
  "sheet.tsx": "sheetClasses",
  "side-bar.tsx": "useSideBar",
  "toast.tsx": "toast",
  "toggle-group.tsx": "toggleGroupVariants",
};

test("the folder holds client modules to check", () => {
  assert.ok(clientModules.length > 0);
});

test("a client module exports components and types only", () => {
  const found = new Map(
    clientModules
      .map(({ name, code }) => [name, otherExports(code).join(" ")] as const)
      .filter(([, names]) => names !== ""),
  );
  const messages = [
    ...[...found]
      .filter(([name, names]) => waiting[name] !== names)
      .map(
        ([name, names]) =>
          `${name}: exports ${names}, which a server component can't call. Move it into a file of its own beside the part, with no "use client".`,
      ),
    ...Object.keys(waiting)
      .filter((name) => !found.has(name))
      .map(
        (name) =>
          `${name}: recorded as waiting, but it keeps the rule now. Take it out of the list.`,
      ),
  ];
  assert.deepEqual(messages, []);
});

test('the classes moved out of a client module carry no "use client"', () => {
  for (const name of readdirSync(folder).filter((file) =>
    file.endsWith("-classes.ts"),
  )) {
    assert.doesNotMatch(uncommented(name), /"use client"/, name);
  }
});
