import assert from "node:assert/strict";
import { test } from "node:test";

// The policy is set on a built website only, so the headers are read as a build reads them.
Object.assign(process.env, { NODE_ENV: "production" });
const { default: configuration } = await import("../../next.config.ts");

const rules = (await configuration.headers?.()) ?? [];
const policy =
  rules
    .flatMap((rule) => rule.headers)
    .find((header) => header.key === "Content-Security-Policy")?.value ?? "";

// Each directive of the policy, by its name, with its sources as written.
const directives = new Map(
  policy
    .split(";")
    .map((part) => part.trim().split(/\s+/))
    .map(([name = "", ...sources]) => [name, sources.join(" ")]),
);

test("the policy stands on every address of a built website", () => {
  assert.notEqual(policy, "");
  assert.deepEqual(
    rules.map((rule) => rule.source),
    ["/:path*"],
  );
});

// Shawqi chose static pages: Next's inline scripts and styles keep running, and an inline
// handler, the usual way an injected tag runs code, never does.
test("an inline handler never runs, and the inline scripts and styles of Next still do", () => {
  assert.equal(directives.get("script-src-attr"), "'none'");
  assert.equal(directives.get("script-src"), "'self' 'unsafe-inline'");
  assert.equal(directives.get("style-src"), "'self' 'unsafe-inline'");
});
