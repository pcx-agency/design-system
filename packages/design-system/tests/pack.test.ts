import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

// The file a project installs: the package packed as a publish packs it. Each command at the
// root builds the package first, so the pack takes that build and skips its own; alone, with no
// build, the test builds first. The README is copied the way the pack copies it.
const packageFolder = fileURLToPath(new URL("../", import.meta.url));
const repositoryFolder = path.join(packageFolder, "..", "..");
const manifest = JSON.parse(
  readFileSync(path.join(packageFolder, "package.json"), "utf8"),
) as Record<string, unknown>;

if (!existsSync(path.join(packageFolder, "dist"))) {
  execFileSync("node", ["scripts/build.ts"], { cwd: packageFolder });
}
execFileSync("node", ["scripts/copy-readme.ts"], { cwd: packageFolder });

const destination = mkdtempSync(path.join(tmpdir(), "pcx-pack-"));
after(() => {
  rmSync(destination, { recursive: true, force: true });
});
execFileSync("pnpm", ["pack", "--pack-destination", destination], {
  cwd: packageFolder,
  env: { ...process.env, npm_config_ignore_scripts: "true" },
  stdio: "pipe",
});
const [archiveName = ""] = readdirSync(destination).filter((name) =>
  name.endsWith(".tgz"),
);
const tarball = path.join(destination, archiveName);
execFileSync("tar", ["-xzf", tarball, "-C", destination]);

// The paths inside the packed file, from the root of the package.
const packed = new Set(
  execFileSync("tar", ["-tzf", tarball], { encoding: "utf8" })
    .split("\n")
    .filter((line) => line !== "")
    .map((line) => line.replace(/^package\//, "")),
);
const textInPack = (name: string) =>
  readFileSync(path.join(destination, "package", name), "utf8");

test("the pack builds the package and copies the README of the repository", () => {
  const scripts = manifest["scripts"] as Record<string, string>;
  assert.equal(
    scripts["prepack"],
    "node scripts/build.ts && node scripts/copy-readme.ts",
  );
});

test("the packed file carries the README of the repository, the license and the notice", () => {
  for (const name of ["README.md", "LICENSE", "NOTICE", "package.json"]) {
    assert.ok(packed.has(name), `${name} is not in the packed file.`);
  }
  assert.equal(
    textInPack("README.md"),
    readFileSync(path.join(repositoryFolder, "README.md"), "utf8"),
  );
});

test("every export points at a file inside the packed file", () => {
  const exports = manifest["exports"] as Record<string, string>;
  const missing = Object.entries(exports).filter(([, target]) => {
    const name = target.replace(/^\.\//, "");
    if (!name.includes("*")) return !packed.has(name);
    const pattern = new RegExp(
      `^${name
        .split("*")
        .map((piece) => piece.replaceAll(/[.+?^${}()|[\]\\]/g, "\\$&"))
        .join("[^/]+")}$`,
    );
    return ![...packed].some((entry) => pattern.test(entry));
  });
  assert.deepEqual(missing, []);
});

// A stylesheet of the package imports a file of its own or of a dependency, and points
// Tailwind CSS at files of its own to read classes from.
test("every import and source of a stylesheet is inside the packed file or a dependency", () => {
  const dependencies = Object.keys(
    manifest["dependencies"] as Record<string, string>,
  );
  const stylesheets = [...packed].filter((name) => name.endsWith(".css"));
  assert.ok(stylesheets.length > 0);
  const missing = stylesheets.flatMap((stylesheet) =>
    [
      ...textInPack(stylesheet).matchAll(
        /@(import|source)\s+["']([^"']+)["']/g,
      ),
    ].flatMap(([statement = "", , target = ""]) => {
      if (target.startsWith(".")) {
        const name = path.posix.join(path.posix.dirname(stylesheet), target);
        const isThere = [...packed].some(
          (entry) => entry === name || entry.startsWith(`${name}/`),
        );
        return isThere ? [] : [`${stylesheet}: ${statement}`];
      }
      const dependency = target.startsWith("@")
        ? target.split("/").slice(0, 2).join("/")
        : (target.split("/")[0] ?? "");
      return dependencies.includes(dependency)
        ? []
        : [`${stylesheet}: ${statement}`];
    }),
  );
  assert.deepEqual(missing, []);
});

// Gilroy is a commercial typeface, so no font file of it may ship. JetBrains Mono comes from its
// own package, so the packed file holds no font file at all, unless it is JetBrains Mono.
test("the packed file holds no font file but JetBrains Mono", () => {
  const fonts = [...packed].filter(
    (name) =>
      /\.(woff2?|ttf|otf|eot)$/i.test(name) && !/jetbrains-mono/i.test(name),
  );
  assert.deepEqual(fonts, []);
});
