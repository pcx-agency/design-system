import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

// A server component of a Next app that imports a module with "use client" gets a reference to
// each export, not the export itself. It can render a component from there, but it can't call a
// function or read a value. So a client module exports components, hooks and types only, and the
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

// The names a file exports that are neither a component, a hook nor a type. A component is
// written `export const Name = function Name`, with a capital first letter. A hook, named `use`
// and a capital, is allowed: a hook can only be called from a client component, so it loses
// nothing by living in a client module.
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
  return names.filter((name) => !/^use[A-Z]/.test(name));
};

// Exports that stay in their client module, each with its reason.
const exceptions: Record<string, string> = {
  "toast.tsx toast": "A toast can only be raised from the client.",
  "dialog.tsx DialogModality":
    "The modality is a context that a client part reads.",
};

// Exports that still break the rule, each waiting for a fix in its own part. A record that no
// longer applies fails, so the list stays true.
const waiting: Record<string, string> = {
  "item.tsx itemMediaVariants": "The Lead moves it after the lanes are joined.",
  "sheet.tsx sheetClasses": "The Lead moves it after the lanes are joined.",
};

test("the folder holds client modules to check", () => {
  assert.ok(clientModules.length > 0);
});

test("a client module exports components, hooks and types only", () => {
  const found = clientModules.flatMap(({ name, code }) =>
    otherExports(code).map((exported) => `${name} ${exported}`),
  );
  const recorded = { ...exceptions, ...waiting };
  const messages = [
    ...found
      .filter((key) => !Object.hasOwn(recorded, key))
      .map(
        (key) =>
          `${key}: a server component can't call it. Move it into a file of its own beside the part, with no "use client".`,
      ),
    ...Object.keys(recorded)
      .filter((key) => !found.includes(key))
      .map(
        (key) =>
          `${key}: recorded, but the file keeps the rule now. Take it out of the list.`,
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
