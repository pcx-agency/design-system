import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { agentRules } from "../source/rules.ts";

// The rules a coding agent reads ship with the package, as data, so the package exports them.
test("the package exports the rules for agents from their own file", () => {
  const manifest = JSON.parse(
    readFileSync(new URL("../package.json", import.meta.url), "utf8"),
  ) as { exports: Record<string, string> };
  assert.equal(manifest.exports["./rules"], "./dist/source/rules.js");
});

test("each section of the rules has its own name, a sentence and its rules", () => {
  const names = agentRules.map((section) => section.id);
  assert.equal(new Set(names).size, names.length);
  for (const section of agentRules) {
    assert.ok(section.title.length > 0, `${section.id} has a title`);
    assert.ok(section.rules.length > 0, `${section.id} has rules`);
    for (const line of [section.summary, ...section.rules]) {
      assert.match(line, /\.["']?$/, `"${line}" ends with a full stop`);
    }
  }
});

// The rules the owner named first stand in the file, each in its section.
test("the file holds the rules the owner named first", () => {
  const summaryOf = (id: string) =>
    agentRules.find((section) => section.id === id)?.summary ?? "";
  const rulesOf = (id: string) =>
    agentRules.find((section) => section.id === id)?.rules.join(" ") ?? "";
  assert.match(summaryOf("tokens"), /never typed again/);
  assert.match(rulesOf("tokens"), /reads it from the package/);
  assert.equal(
    summaryOf("components"),
    "Build with a part before building a part.",
  );
});
