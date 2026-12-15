import { copyFileSync } from "node:fs";

// The npm page of the package shows the README inside it. The README of the repository is the
// one text, so the pack copies it into the package, and git ignores the copy.
const repositoryFolder = new URL("../../../", import.meta.url);
const packageFolder = new URL("../", import.meta.url);

copyFileSync(
  new URL("README.md", repositoryFolder),
  new URL("README.md", packageFolder),
);
