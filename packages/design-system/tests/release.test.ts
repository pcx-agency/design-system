import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { versionThatEndsWell } from "../scripts/versions.ts";

// The package is released through ChangeSets and the Release workflow, as the packages of the
// dev kit are: the workflow runs only when someone starts it, and it stages a version that the
// owner approves on npm with his two-factor code.
const repositoryFolder = new URL("../../../", import.meta.url);
const textOf = (name: string) =>
  readFileSync(new URL(name, repositoryFolder), "utf8");

const workflow = textOf(".github/workflows/release.yml");
// The names of the settings belong to ChangeSets and npm, so they are read as written.
const settings = JSON.parse(textOf(".changeset/config.json")) as Record<
  string,
  unknown
>;
const manifest = JSON.parse(
  textOf("packages/design-system/package.json"),
) as Record<string, unknown>;
const rootManifest = JSON.parse(textOf("package.json")) as {
  packageManager: string;
};

// The lines of a top-level key of the workflow, without the key itself.
const sectionOf = function sectionOf(key: string): string[] {
  const lines = workflow.split("\n");
  const start = lines.indexOf(`${key}:`);
  assert.notEqual(start, -1, `The workflow has no ${key}.`);
  const after = lines.slice(start + 1);
  const end = after.findIndex((line) => line !== "" && !line.startsWith(" "));
  return after
    .slice(0, end === -1 ? undefined : end)
    .map((line) => line.trim())
    .filter((line) => line !== "");
};

test("the release workflow runs only when someone starts it, on main", () => {
  assert.deepEqual(sectionOf("on"), ["workflow_dispatch:"]);
  assert.match(workflow, /if: github\.ref == 'refs\/heads\/main'/);
});

test("the release workflow may push tags and nothing more", () => {
  assert.deepEqual(sectionOf("permissions"), ["contents: write"]);
  const tokenLines = workflow
    .split("\n")
    .filter((line) => line.includes("secrets."));
  assert.deepEqual(
    tokenLines.map((line) => line.trim()),
    ["NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}"],
  );
});

test("a release stages a public version on the public npm registry", () => {
  assert.equal(settings["access"], "public");
  assert.equal(settings["stagedPublishing"], true);
  assert.equal(settings["baseBranch"], "main");
  assert.equal(manifest["private"], undefined);
  assert.deepEqual(manifest["publishConfig"], {
    access: "public",
    registry: "https://registry.npmjs.org",
  });
  assert.match(workflow, /registry-url: https:\/\/registry\.npmjs\.org\n/);
});

// ChangeSets stages a version only with PNPM 11.3.0 or later.
test("the repository pins a PNPM that stages", () => {
  const [major = 0, minor = 0] = /^pnpm@(\d+)\.(\d+)\.\d+$/
    .exec(rootManifest.packageManager)
    ?.slice(1)
    .map(Number) ?? [0, 0];
  assert.ok(
    major > 11 || (major === 11 && minor >= 3),
    `${rootManifest.packageManager} can't stage a version.`,
  );
});

test("a new version moves on to the next patch that ends well", () => {
  assert.equal(versionThatEndsWell("0.1.0"), "0.1.0");
  assert.equal(versionThatEndsWell("0.1.5"), "0.1.5");
  assert.equal(versionThatEndsWell("0.2.3"), "0.2.4");
  assert.equal(versionThatEndsWell("0.2.9"), "0.2.10");
  assert.throws(() => versionThatEndsWell("0.2.0-beta"));
});
