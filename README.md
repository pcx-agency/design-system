# design-system

This repository belongs to PCX and follows the team rules at https://github.com/pcx-agency/dev-kit

## After cloning

Run these two commands inside the repository, then start a new session:

```
claude plugin marketplace add pcx-agency/dev-kit --scope project
claude plugin install pcx@pcx-agency --scope project
```

## Checks

Every pull request runs the `checks` workflow: the project checks when there is a `package.json`, then the PCX checks for stray files, the role stamp and the writing rules.

## What is here

- `packages/design-system`: the color, typography, and layout tokens in the Design Tokens Community Group format, the script that builds the brand scales, and the outputs it writes: a Tailwind CSS theme, with one utility per text style such as `text-title` and the utilities of the frame, the corners, and the lines such as `px-frame-padding` and `rounded-control`, and the data the website reads.
- `apps/guidelines`: the brand guidelines website, built with Next.js. It has three pages: Color, Typography, and Layout.

## Run it

Use Node 22 and PNPM.

```
pnpm install
pnpm check
pnpm dev
```

`pnpm dev` serves the website at http://localhost:4260. After a change to a recipe or a token file, run `pnpm generate`, then `pnpm check`.

## Shared settings

The lint, format and TypeScript settings come from the PCX dev kit, as the packages `@pcx.agency/eslint-config`, `@pcx.agency/prettier-config` and `@pcx.agency/typescript-config`.

- `pnpm lint` runs ESLint with the shared rules, the owner's naming rules among them.
- `pnpm format` formats every file with Prettier and sorts the Tailwind CSS classes. `pnpm format:check` only checks.
- `pnpm check` runs the type check, the lint, the format check, the tests and the build, in that order.
- The files that `pnpm generate` writes are left out of the format check, in `.prettierignore`.
- A `postinstall` script keeps `pnpm-lock.yaml` formatted after an install or an add. After a remove, run `pnpm install` or `pnpm format:lock`.

## Fonts

Gilroy is a commercial typeface, so its files never enter the repository. Place `gilroy-regular.woff2`, `gilroy-medium.woff2`, `gilroy-semi-bold.woff2`, `gilroy-bold.woff2` and `gilroy-extra-bold.woff2` in `apps/guidelines/public/fonts/gilroy/` on each Mac. Git ignores that folder. Without the files, the website falls back to the system font.

JetBrains Mono, the code font, is free under the SIL Open Font License. It comes with the design system through the `@fontsource/jetbrains-mono` package, so there is nothing to place by hand.
