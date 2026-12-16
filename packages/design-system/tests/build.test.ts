import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

// The package ships JavaScript, built from its TypeScript into dist, so a project needs no
// compiler for it. Each export that names a module points into dist, at the place the build
// writes the module of a source file that the build includes.
const packageFolder = new URL("../", import.meta.url);
const manifest = JSON.parse(
  readFileSync(new URL("package.json", packageFolder), "utf8"),
) as { exports: Record<string, string> };
const settingsForBuilding = JSON.parse(
  readFileSync(new URL("tsconfig.build.json", packageFolder), "utf8"),
) as { include: string[] };

const sourceFiles = ["source", "generated"].flatMap((folder) =>
  readdirSync(new URL(`${folder}/`, packageFolder), {
    recursive: true,
    encoding: "utf8",
  }).map((name) => `${folder}/${name}`),
);

// A pattern of the build or of an export, as a test of a path. A star stands for one name.
const matcherOf = (pattern: string) =>
  new RegExp(`^${pattern.replaceAll(".", "\\.").replace("*", "[^/]+")}$`);
const isBuilt = (file: string) =>
  settingsForBuilding.include.some((pattern) => matcherOf(pattern).test(file));

test("every export of a module points at JavaScript the build writes", () => {
  const modules = Object.entries(manifest.exports).filter(
    ([, target]) => !/\.(css|json|svg)$|\/\*$|^\.\/package\.json$/.test(target),
  );
  assert.ok(modules.length > 0);
  for (const [path, target] of modules) {
    assert.match(target, /^\.\/dist\/.+\.js$/, `${path} points at ${target}.`);
    const source = matcherOf(
      target.replace(/^\.\/dist\//, "").replace(/\.js$/, ".tsx?"),
    );
    const files = sourceFiles.filter((file) => source.test(file));
    assert.ok(files.length > 0, `${path} is built from no source file.`);
    for (const file of files) {
      assert.ok(
        isBuilt(file),
        `The build leaves out ${file}, which ${path} exports.`,
      );
    }
  }
});

test("the stylesheets, the editor themes, the token files and the logo ship as written", () => {
  for (const [path, target] of Object.entries(manifest.exports)) {
    if (/\.(css|json|svg)$|\/\*$/.test(target)) {
      assert.doesNotMatch(target, /^\.\/dist\//, `${path} points into dist.`);
    }
  }
});

// The website reads the package built, so each command at the root that reads the website builds
// the package first. A fresh clone has no build, and an old build would hide a change.
test("every command that reads the website builds the package first", () => {
  const { scripts } = JSON.parse(
    readFileSync(new URL("../../package.json", packageFolder), "utf8"),
  ) as { scripts: Record<string, string> };
  assert.equal(
    scripts["build:package"],
    "pnpm --filter @pcx.agency/design-system run build",
  );
  for (const name of ["typecheck", "lint", "test", "dev"]) {
    assert.match(
      scripts[name] ?? "",
      /^pnpm run build:package && /,
      `pnpm ${name} reads the package before it is built.`,
    );
  }
  assert.equal(scripts.build, "pnpm --recursive run build");
});

// A build of the package takes about eight seconds on the runner of the checks, so the whole
// check builds it once, first, and runs the rest without building it again.
test("the whole check builds the package once, before everything else", () => {
  const { scripts } = JSON.parse(
    readFileSync(new URL("../../package.json", packageFolder), "utf8"),
  ) as { scripts: Record<string, string> };
  const steps = (scripts.check ?? "").split(" && ");
  assert.deepEqual(steps, [
    "pnpm run build:package",
    "pnpm run typecheck:after-build",
    "pnpm run lint:after-build",
    "pnpm run format:check",
    "pnpm run test:after-build",
    "pnpm run build:website",
    "pnpm run check:pages",
  ]);
  for (const step of steps.slice(1)) {
    const name = step.replace("pnpm run ", "");
    const command = scripts[name] ?? "";
    assert.ok(
      !command.includes("build:package") &&
        !command.includes("--recursive run build"),
      `pnpm ${name} builds the package again.`,
    );
  }
});
