import { strict as assert } from "node:assert";
import { test } from "node:test";

import { copyForCodeSnippet } from "../../components/code-snippet-copy.ts";
import { linesHolding } from "../../components/package-code.ts";

import { piecesOf } from "./website.ts";

// A copy runs where it is pasted. A change shown before and after copies as the new code
// alone, so a reader never pastes the old line and the new one together.
test("a snippet copies a change shown before and after as the new code alone", () => {
  const code = "const size = 12;\nconst size = 16;\nexport { size };";
  assert.equal(
    copyForCodeSnippet(code, "file", { 1: "removed", 2: "added" }),
    "const size = 16;\nexport { size };",
  );
  assert.equal(copyForCodeSnippet(code, "file", { 2: "added" }), code);
  assert.equal(
    copyForCodeSnippet(
      "$ pnpm add zod\nDone in 2s\n$ pnpm test",
      "terminal",
      {},
    ),
    "pnpm add zod\npnpm test",
  );
});

// A removed line is shown and never copied, in a terminal as in a file.
test("a terminal copies no command marked removed", () => {
  assert.equal(
    copyForCodeSnippet("$ npm install\n$ pnpm install", "terminal", {
      1: "removed",
      2: "added",
    }),
    "pnpm install",
  );
});

test("the migration note copies its alert as one whole element", () => {
  const change = piecesOf("components/migration-figures.tsx").find(
    ({ text }) => text.includes("isUrgent") && text.includes("isInterrupting"),
  );
  assert.ok(change, "The migration note shows the alert before and after.");
  const marks = Object.fromEntries([
    ...linesHolding(change.text, "isUrgent").map(
      (line) => [line, "removed"] as const,
    ),
    ...linesHolding(change.text, "isInterrupting").map(
      (line) => [line, "added"] as const,
    ),
  ]);
  const copied = copyForCodeSnippet(change.text, "file", marks);
  assert.equal(copied.match(/<Alert\b/g)?.length, 1);
  assert.equal(copied.match(/<\/Alert>/g)?.length, 1);
  assert.ok(!copied.includes("isUrgent"));
});
