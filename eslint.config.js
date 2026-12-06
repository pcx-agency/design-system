// @ts-check

import { base, next, react } from "@pcx.agency/eslint-config";

// The files of the guidelines website. The React and Next rules apply to them only.
const website = ["apps/guidelines/**/*.{ts,tsx,mjs}"];

export default [
  {
    // Written by `pnpm generate` or by Next, never by hand.
    name: "design-system/ignores",
    ignores: ["packages/design-system/generated/**", "**/next-env.d.ts"],
  },
  ...base,
  ...[...react, ...next].map((configuration) => ({
    ...configuration,
    files: website,
  })),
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
    files: ["packages/design-system/**/*.ts"],
    rules: { "import-x/extensions": ["error", "ignorePackages"] },
  },
];
