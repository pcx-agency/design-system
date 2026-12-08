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

## Components

The components live in the package, in `packages/design-system/source/components`. Each one starts from ShadCN, on Base UI, and is then rewritten onto the tokens.

- Add one from the package folder: `pnpm dlx shadcn@latest add <name> -c .`. The settings are in `components.json`.
- Then move it onto the design system: color roles in place of ShadCN's colors, the text styles, the corners, full words in names, and `classNames` from `source/class-names.ts` to join classes.
- A color of a component is a set of roles in the theme tokens: its fill, that fill under the pointer, the letters on the fill, and its ink. A test holds each of them to AA.
- An icon beside the text of a button takes `data-icon="inline-start"` or `data-icon="inline-end"`, as ShadCN marks it. The button then takes one unit of space off the padding on that side.
- A field that stays dark or light in every theme takes the `on-dark-field` or the `on-light-field` utility. The focus outline inside then takes the shade that can be seen on it.
- Tailwind Plus and Catalyst are studied for their design only. Their license doesn't allow their code, or code derived from it, in a library, so none of it goes into the package.
- A page imports a component by its file, such as `@pcx-agency/design-system/components/button`.
- The website's stylesheet imports `@pcx-agency/design-system/components.css`, so Tailwind CSS keeps the classes of the components.
- A component uses the utilities of the package only. The `label` and `code` utilities still live in the website.
- ShadCN's code needs three changes before any other. `cn` becomes `classNames`. An icon from `lucide-react` becomes a mark drawn in `source/components/icons.tsx`, because the package has no icon library; `lucide-react` is for the website only. A name that breaks the lint rule `pcx/long-letter-before-capital` is renamed. A part also takes PCX's own name where the owner chose one: ShadCN's dropdown menu is `menu` here, and the panel that a row opens is an inner menu, built on `MenuInner`.
- A part shares the button's props and looks where it can: `variant`, `color` and `size`, the same seven colors, the focus outline, the touch target of 44 pixels and the disabled look. Where a part can't follow one of them, its comment says why. A field has one size: the input, the multi-line input, the input group, the select and the native select. A project that needs another size builds it in the project, on top of the part.
- `menu` and `toggle-group` are client modules. A server component imports their components only, never a helper from those files.
- A badge is a link or a button only through `render`, and only then does it take hover, focus and the touch target. An outline, in a badge, a button or a toggle, takes the ink of its own color at 40 percent. A page that wants the line of the frame or the yellow point on a badge sets them itself, as `Tag` does. A toggle group hands `variant`, `size` and `color` to its items, and every item needs a `value`.
- The numbers a page shows about a part live in the package beside the part, in `source/components/<part>-measures.ts`, and a test holds the part's classes to them. A page imports them as `@pcx-agency/design-system/measures/<part>`.
- The test `tests/parts.test.ts` holds the house rules for every component file: no gradient, no glow, no shadow, no typed color and no icon library.
- There is no look for a destructive action or for an error yet, because the tokens have no status colors.
- Each part has its own page on the guidelines website, at `apps/guidelines/app/components/<part>/page.tsx`, with its pieces in `apps/guidelines/components/<part>-*.tsx`. The part is also named in `apps/guidelines/components/parts.ts`, which the Components page reads to list the parts and to count them.

## Fonts

Gilroy is a commercial typeface, so its files never enter the repository. Place `gilroy-medium.woff2`, `gilroy-semi-bold.woff2`, `gilroy-bold.woff2` and `gilroy-extra-bold.woff2` in `apps/guidelines/public/fonts/gilroy/` on each Mac. Git ignores that folder. Without the files, the website falls back to the system font.

JetBrains Mono, the code font, is free under the SIL Open Font License. It comes with the design system through the `@fontsource/jetbrains-mono` package, so there is nothing to place by hand.
