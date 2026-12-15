// Builds the package to JavaScript, so a project installs plain modules with their types and
// needs no compiler for them. TypeScript writes each module the exports name, and every module it
// imports, into dist, in the same folders as the source. The source ships too, for the CSS, which
// reads the classes of the components from it, and for the rules that agents read.

import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const packageFolder = new URL("../", import.meta.url);
const output = new URL("dist/", packageFolder);

rmSync(output, { recursive: true, force: true });
execFileSync("tsc", ["--project", "tsconfig.build.json"], {
  cwd: packageFolder,
  stdio: "inherit",
});

// TypeScript writes `.js` into the imports of a module, but keeps `.ts` and `.tsx` in the
// imports of its types, and a project that reads those types finds no such file. So the types
// import the `.js` names as well, and a project finds the types beside each one.
const sourceExtension =
  /((?:from|import\()\s*["']\.{1,2}\/[^"']+)\.tsx?(["'])/g;

for (const name of readdirSync(output, { recursive: true, encoding: "utf8" })) {
  if (!name.endsWith(".d.ts")) continue;
  const file = new URL(name, output);
  const text = readFileSync(file, "utf8");
  writeFileSync(
    file,
    text.replaceAll(
      sourceExtension,
      (_, specifier: string, quote: string) => `${specifier}.js${quote}`,
    ),
  );
}

// Every export that names JavaScript points at a module the build wrote, with its types beside
// it. A pattern with a star matches at least one.
const manifest = JSON.parse(
  readFileSync(new URL("package.json", packageFolder), "utf8"),
) as { exports: Record<string, string> };
const built = readdirSync(output, { recursive: true, encoding: "utf8" }).map(
  (name) => `./dist/${name}`,
);
const missing = Object.entries(manifest.exports)
  .filter(([, target]) => target.startsWith("./dist/"))
  .filter(([, target]) => {
    const pattern = new RegExp(
      `^${target.replaceAll(".", "\\.").replace("*", "[^/]+")}$`,
    );
    const modules = built.filter((name) => pattern.test(name));
    return (
      modules.length === 0 ||
      modules.some((name) => !built.includes(name.replace(/\.js$/, ".d.ts")))
    );
  })
  .map(([path]) => path);

if (missing.length > 0) {
  throw new Error(
    `The build wrote no module or no types for these exports: ${missing.join(", ")}.`,
  );
}
