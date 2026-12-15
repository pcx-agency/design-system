// @ts-check

import { base, next, react } from "@pcx.agency/eslint-config";

// The files of the guidelines website. The Next rules apply to them only.
const website = ["apps/guidelines/**/*.{ts,tsx,mjs}"];

// The React rules also apply to the components of the design system.
const reactFiles = [...website, "packages/design-system/source/**/*.tsx"];

export default [
  {
    // Written by `pnpm generate` or by Next, never by hand.
    name: "design-system/ignores",
    ignores: ["packages/design-system/generated/**", "**/next-env.d.ts"],
  },
  ...base,
  ...react.map((configuration) => ({ ...configuration, files: reactFiles })),
  ...next.map((configuration) => ({ ...configuration, files: website })),
  {
    // The Next rules look for the pages of the website from its own folder.
    name: "design-system/website",
    files: website,
    settings: { next: { rootDir: "apps/guidelines/" } },
  },
  {
    // Node strips the types when it runs the scripts and the tests of the package, and it
    // only finds the files of a relative import when the extension is written out.
    name: "design-system/package-imports",
    files: ["packages/design-system/**/*.{ts,tsx}"],
    rules: { "import-x/extensions": ["error", "ignorePackages"] },
  },
  {
    // Node runs the tests and the scripts of the website as they are, the tests of its source,
    // the checks of its rendered pages and the print of the PDF alike, so their imports name the
    // file with its extension too.
    name: "design-system/website-tests",
    files: ["apps/guidelines/tests/**/*.ts", "apps/guidelines/scripts/**/*.ts"],
    rules: { "import-x/extensions": ["error", "ignorePackages"] },
  },
];
