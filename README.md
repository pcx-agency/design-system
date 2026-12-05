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

- `packages/design-system`: the color tokens in the Design Tokens Community Group format, the script that builds the brand scales, and the outputs it writes: a Tailwind CSS theme and the data the website reads.
- `apps/guidelines`: the brand guidelines website, built with Next.js. For now it has one page, Color.

## Run it

Use Node 22 and PNPM.

```
pnpm install
pnpm check
pnpm dev
```

`pnpm dev` serves the website at http://localhost:4260. After a change to a recipe or a token file, run `pnpm generate`, then `pnpm check`.

## Fonts

Gilroy is a commercial typeface, so its files never enter the repository. Place `gilroy-regular.woff2`, `gilroy-medium.woff2`, `gilroy-semi-bold.woff2` and `gilroy-bold.woff2` in `apps/guidelines/public/fonts/gilroy/` on each Mac. Git ignores that folder. Without the files, the website falls back to the system font.
