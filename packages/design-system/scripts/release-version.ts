// The step of a release after `changeset version`: the new version of the package ends well.
// When it doesn't, the package file and the heading of the change log move on to the next patch
// that does. Run by `pnpm run release:version` at the root.

import { existsSync, readFileSync, writeFileSync } from "node:fs";

import { versionThatEndsWell } from "./versions.ts";

const manifestFile = new URL("../package.json", import.meta.url);
const changeLog = new URL("../CHANGELOG.md", import.meta.url);

const manifest = JSON.parse(readFileSync(manifestFile, "utf8")) as {
  version: string;
};
const from = manifest.version;
const to = versionThatEndsWell(from);

if (to !== from) {
  writeFileSync(
    manifestFile,
    readFileSync(manifestFile, "utf8").replace(
      `"version": "${from}"`,
      `"version": "${to}"`,
    ),
  );
  if (existsSync(changeLog)) {
    writeFileSync(
      changeLog,
      readFileSync(changeLog, "utf8").replace(`## ${from}\n`, `## ${to}\n`),
    );
  }
  process.stdout.write(`Moved the version from ${from} to ${to}.\n`);
}
