import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// The code is under the MIT License, and a notice keeps the name, the logo and the brand copy
// as PCX's. The package carries both files, the same as the root of the repository, so a
// project that installs it gets the license and the notice with it.
const packageFolder = new URL("../", import.meta.url);
const repositoryFolder = new URL("../../../", import.meta.url);
const textOf = (folder: URL, name: string) =>
  readFileSync(new URL(name, folder), "utf8");

test("the package carries the license and the notice of the repository", () => {
  for (const name of ["LICENSE", "NOTICE"]) {
    assert.equal(
      textOf(packageFolder, name),
      textOf(repositoryFolder, name),
      `packages/design-system/${name} differs from the one at the root.`,
    );
  }
  assert.match(
    textOf(packageFolder, "LICENSE"),
    /^MIT License\n\nCopyright \(c\) \d+ PCX Agency\n/,
  );
  const manifest = JSON.parse(textOf(packageFolder, "package.json")) as {
    license?: string;
    files?: string[];
  };
  assert.equal(manifest.license, "MIT");
  assert.ok(
    manifest.files?.includes("LICENSE"),
    "The package files leave out LICENSE.",
  );
  assert.ok(
    manifest.files?.includes("NOTICE"),
    "The package files leave out NOTICE.",
  );
});
