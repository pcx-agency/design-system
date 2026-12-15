import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { agentRules } from "@pcx.agency/design-system/rules";

// The Claude Code page shows the rules the package ships, drawn from the same file, so the page
// and the file an agent reads never differ.
const page = readFileSync(
  new URL("../../components/claude-code-notes.tsx", import.meta.url),
  "utf8",
);

test("the Claude Code page draws every section of the rules from the package", () => {
  assert.match(page, /from "@pcx\.agency\/design-system\/rules"/);
  for (const section of agentRules) {
    assert.ok(
      page.includes(`ruleSection("${section.id}")`),
      `the page draws the section "${section.id}" from the package`,
    );
  }
});

// A rule typed into the page would stand apart from the file and drift from it.
test("the Claude Code page types no rule of its own", () => {
  assert.doesNotMatch(
    page,
    /\brules: \[/,
    "a list of rules on the page comes from the package",
  );
  for (const section of agentRules) {
    for (const line of [section.summary, ...section.rules]) {
      assert.ok(
        !page.includes(JSON.stringify(line).slice(1, -1).slice(0, 40)),
        `the page types "${line}" again`,
      );
    }
  }
});
