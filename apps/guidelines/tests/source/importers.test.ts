import { basename } from "node:path";
import { test } from "node:test";

import { importTarget, importsOf, noBreach, sourceFiles } from "./website.ts";

// A file no page reaches is dead: its rules go untested and its words go unread, and the next
// page may copy it. So every file of the pages and their pieces has an importer, unless Next
// reads it itself as a route.

// The names of the files Next reads from the folder of the routes.
const routeFile =
  /^(?:page|layout|template|loading|error|global-error|not-found|default|route|sitemap|robots|manifest|icon|apple-icon|opengraph-image|twitter-image)\.(?:tsx|ts)$|^favicon\.ico$/;

// Files with no importer today, each with its reason. Each is an open point.
const withoutImporter: Partial<Record<string, string>> = {};

// The files a test imports do not count, so only the files of the pages are read.
const imported = new Set(
  sourceFiles.flatMap((importer) =>
    importsOf(importer).flatMap((specifier) => {
      const file = importTarget(importer, specifier);
      return file ? [file] : [];
    }),
  ),
);

const dead = sourceFiles.filter(
  (name) =>
    !imported.has(name) &&
    !(name.startsWith("app/") && routeFile.test(basename(name))),
);

test("every file of the pages has an importer or is a route", () => {
  noBreach(
    dead
      .filter((name) => withoutImporter[name] === undefined)
      .map(
        (name) =>
          `${name}: no file imports it. Use it from a page or a piece, or delete it.`,
      ),
  );
});

test("every file on the list of files without an importer still has none", () => {
  noBreach(
    Object.keys(withoutImporter)
      .filter((name) => !dead.includes(name))
      .map(
        (name) =>
          `${name}: a file imports it now, or it is gone. Take it out of withoutImporter in tests/source/importers.test.ts.`,
      ),
  );
});
