# design-system

The PCX design system: the brand guidelines website and the package every PCX project installs. PCX is a web engineering agency. It reviews, builds, and re-engineers websites, web applications, platforms, and digital products for business owners who sell online.

## Issues and pull requests

Only the PCX team opens issues and pull requests, here and in every other PCX repository. If you are not on the team and found a problem or have a question, write to shawqi@pcx.agency.

## What is here

- `packages/design-system`: the package. It holds the color, typography and layout tokens in the Design Tokens Community Group format, the Tailwind CSS theme made from them, the graphic devices, the code font, the logo, and the components, each started from ShadCN on Base UI and rewritten onto the tokens.
- `apps/guidelines`: the brand guidelines website, built with Next.js from that same package. Its Brand half covers brand core, the logo, color, typography, layout, the devices, iconography, illustration, the cinematic scenes, and the files. Its System half covers every component, accessibility, contributing, migration, and the rules for Claude Code.

## Run it

You need Node 22.18 or later and git. PNPM comes through Corepack, at the version `package.json` names. Where Node sits in a folder your user can't write to, `corepack enable` needs `sudo`, or install that version of PNPM yourself.

```
corepack enable
pnpm install
pnpm check
pnpm check:pcx
pnpm dev
```

- `pnpm check` runs the type check, the lint, the format check, the tests, the build and the checks of the rendered pages, in that order.
- The website reads the package built, so `pnpm typecheck`, `pnpm lint`, `pnpm test` and `pnpm build` each build the package first, and none reads an old build. `pnpm check` builds it once, first, then runs the rest without building it again. The checks of the pages open each page in the Chrome installed on the machine.
- `pnpm check:pcx` runs the PCX checks from the public package `@pcx.agency/checks`: the tracked files, the writing rules and the number rule.
- `pnpm dev` builds the package and serves the website at http://localhost:4260. It builds the package again whenever one of its files changes.
- After a change to a recipe or a token file, run `pnpm generate`, then `pnpm check`.

Every pull request runs the same checks in the `checks` workflow, and the role stamp of the team on top.

## Use the package in a project

The README of the package, [packages/design-system/README.md](packages/design-system/README.md), says how a project installs it, and its npm page shows the same text. A project of the team also places its licensed Gilroy files and writes their `@font-face` rules, as `apps/guidelines/app/globals.css` does.

## Fonts

Gilroy, the typeface of every word, is commercial, so its files never enter the repository or the package. Each Mac of the team places `gilroy-medium.woff2`, `gilroy-semi-bold.woff2`, `gilroy-bold.woff2` and `gilroy-extra-bold.woff2` in `apps/guidelines/public/fonts/gilroy/`, a folder git ignores. Without them, the website falls back to the system font, and the checks of the pages that are true only in Gilroy say so and are skipped.

JetBrains Mono, the code font, is free under the SIL Open Font License. It comes with the package through `@fontsource/jetbrains-mono`.

## Hosting

Vercel builds the website from this repository, in the project `design-system` of the PCX team. Each merge into main publishes it, and each pull request gets a private preview, which only the team can open.

- `apps/guidelines/vercel.json` holds the commands of the build. The host runs `pnpm build:host`, which builds the package, places the licensed files and builds the website.
- The Gilroy files and the baked motion icons come from `licensed-files`, a private store of the team on Vercel. `apps/guidelines/scripts/licensed-files.ts` lists them. The build stops when one is missing, so the website never goes online in the system font.
- Vercel gives the build the key of the store in `BLOB_READ_WRITE_TOKEN`. The key never enters the repository.
- `ENABLE_EXPERIMENTAL_COREPACK` is set to `1` there, so the host installs with the PNPM version that `package.json` names.
- `WEBSITE_ADDRESS` holds the address of the website, for production only. It fills the page list for search engines. A preview has none, so search engines read nothing there.
- To add a licensed file, put it in the store under the same name and name it in the list. A test fails when the website loads a file the list doesn't hold.

## Motion icons

The motion icons come from Iconly, whose license forbids passing its files on, so they never enter the repository or the package, baked or not. Each Mac of the team places them in `apps/guidelines/public/motion/`, a folder git ignores, and a test fails if one is ever tracked.

The Motion icon plays a file on the light player of Lottie, which runs no expression, so the script policy of the website needs no eval. A file from Iconly moves on expressions for its spring, so it is baked first. To add an icon:

- Put its Lottie file in `apps/guidelines/public/motion/`, named for the icon, such as `success.json`.
- Bake it with `pnpm motion:bake`. Each file plays once in Chrome on the full player, and what its expressions give, four times a frame, is written as plain keyframes in `success.baked.json` beside it. The original stays. A file it can't bake, or one the Motion icon would refuse, leaves no baked file, and the command fails and says why.
- Check it with `pnpm check`. The checks of the pages play each baked file beside its original and fail where a frame stands more than 5 percent apart. They also fail unless every motion icon on the Iconography page draws under the script policy, with nothing blocked. A machine without the files skips both and says why.
- For the Iconography page to show it, name it in `motionIcons` in `apps/guidelines/components/iconography-data.ts`.

## Shared settings

The lint, format and TypeScript settings come from the public packages `@pcx.agency/eslint-config`, `@pcx.agency/prettier-config` and `@pcx.agency/typescript-config`.

- `pnpm lint` runs ESLint with the shared rules, the naming rules of PCX among them.
- `pnpm format` formats every file with Prettier and sorts the Tailwind CSS classes. `pnpm format:check` only checks.
- The files that `pnpm generate` writes are left out of the format check, in `.prettierignore`.
- A `postinstall` script keeps `pnpm-lock.yaml` formatted after an install or an add. After a remove, run `pnpm install` or `pnpm format:lock`.

## Components

The components live in the package, in `packages/design-system/source/components`.

- A part is added from the package folder with ShadCN's CLI: `pnpm dlx shadcn@latest add <name> -c .`. The settings are in `components.json`.
- It then moves onto the design system: color roles in place of ShadCN's colors, the text styles, the corners, full words in names, and `classNames` from `source/class-names.ts` to join classes.
- A color of a component is a set of roles in the theme tokens: its fill, that fill under the pointer, the letters on the fill, and its ink. A test holds each of them to AA in both themes.
- A status takes a brand color: Digital Pink for an error and for deleting, Innovation Yellow for a warning, Deep Tech Purple for a success, and Electric Blue for a note.
- Every icon comes from Lucide through one file, `source/components/icons.tsx`. No other file of the package imports an icon library, and a test holds that.
- An icon beside the text of a button takes `data-icon="inline-start"` or `data-icon="inline-end"`, as ShadCN marks it. The button then takes one unit of space off the padding on that side.
- A field that stays dark or light in every theme takes the `on-dark-field` or the `on-light-field` utility, so the focus outline inside takes the shade that can be seen on it.
- Tailwind Plus and Catalyst are studied for their design only. Their license doesn't allow their code, or code derived from it, in a library, so none of it is in the package.
- A page imports a component by its file, such as `@pcx.agency/design-system/components/button`.
- The numbers a page shows about a part live beside the part, in `source/components/<part>-measures.ts`, and a test holds the part's classes to them.
- The test `tests/parts.test.ts` holds the house rules for every component file: no gradient, no glow, no shadow, no typed color, no typed font and no icon library outside `icons.tsx`.
- The test `apps/guidelines/tests/source/looks.test.ts` holds the website to the same rules. Every value a class of the website types in square brackets stands, with its reason, in `apps/guidelines/tests/source/values-apart.ts`, as the package records its own. No style or stylesheet writes out a size or names a color such as red, and no drawing names a family outside the tokens.
- The theme takes out what Tailwind gives by default and the brand doesn't use: its weights, its sizes of text, and its white and black. A class such as `text-sm` or `bg-white` draws nothing, and the test of the website fails on it.
- Each part has its page at `apps/guidelines/app/components/<part>/page.tsx`, with its pieces in `apps/guidelines/components/<part>-*.tsx`, and is named in `apps/guidelines/components/parts.ts`, which the Components page reads.

## Code block and code theme

The Code block is ShadCN's code block, moved onto the design system. Its code takes the PCX code theme: nine pieces, such as a keyword or a string, each a role of the theme tokens from the brand colors and Slate. A test holds every piece to AA on the ground, and on the wash of a marked line, in both themes.

- The roles are `code-text`, `code-comment`, `code-punctuation`, `code-keyword`, `code-string`, `code-function`, `code-type`, `code-property` and `code-constant`, in `tokens/theme-dark.tokens.json` and `tokens/theme-light.tokens.json`. Each is a utility too, such as `text-code-keyword`.
- `source/code-theme.ts` names the pieces and the TextMate scopes each one colors. The generator writes the two editor themes from it, `generated/code-theme-dark.json` and `generated/code-theme-light.json`, in the color theme format of VS Code.
- A server colors code with `highlightCode`, from `@pcx.agency/design-system/code-highlighter`, so a page never sends the highlighter. A client component reads `useCodeHighlight`, which loads the highlighter only when it runs. Both use Shiki.
- Shiki reads the editor themes as they are: import `@pcx.agency/design-system/code-themes/dark` and `@pcx.agency/design-system/code-themes/light`, and pass both to `createHighlighter` in `themes`. Their names are "PCX Dark" and "PCX Light".
- VS Code loads a color theme through an extension: a folder with a `package.json` whose `contributes.themes` names each file, with `uiTheme` set to `vs-dark` for the dark theme and to `vs` for the light one. The package ships the theme files, not the extension.
- The shade of each piece in each theme, and its ratios, are in `@pcx.agency/design-system/color` as `color.code`, so a page shows them without measuring.
- The header holds `TitleForCodeBlock` (with `file`, its folder stands quiet before the name of the file), then `LanguageForCodeBlock` and the copy button. The copy button is an icon button with a hint, and it turns to a check and the word "Copied".
- For a terminal, `TitleForCodeBlock` takes `kind="terminal"`, and a line of a command takes `variant="command"`, which draws the prompt before it. A run that failed or passed sets `status` on the block to `error` or `success`: `ResultForCodeBlock` says so in the header with its mark, and the line that failed or passed takes `variant="error"` or `variant="success"`.

## Rules for coding agents

The rules a coding agent follows when it builds with the design system ship with the package, in `packages/design-system/source/rules.ts`. They are data, not a markdown file: each section has a name, one sentence that sums it up, and its rules.

- In a project, an agent reads `node_modules/@pcx.agency/design-system/source/rules.ts`, so it holds the rules of the version the project installs.
- A script imports them as `agentRules` from `@pcx.agency/design-system/rules`.
- The Claude Code page of the website draws its rules from the same file, and a test in `apps/guidelines/tests/source/agent-rules.test.ts` holds the page to it. A rule changes in the file, never on the page.

## Accessibility

Every pair of words and ground that the package allows reaches WCAG AA in the light and the dark theme, a focus outline can be seen on every ground, and a control that stands alone takes a touch target of 44 pixels on a touch screen. `packages/design-system/tests/contrast.test.ts` holds the contrast, and the rendered checks of the website hold the touch targets.

## Release

The package goes to the public npm registry, under the `@pcx.agency` scope, so anyone installs it without a token. Versions and change logs come from ChangeSets, as in the dev kit.

- A pull request that changes the package adds a changeset file by hand in `.changeset/`, named with a few plain words. Its front matter names the package and the bump type (`patch`, `minor` or `major`), and the text below it becomes the change log line.
- `pnpm run release:version` turns the changeset files into a new version and change log, moves a version that ends in an odd digit other than 5 on to the next patch that ends well, and formats everything. The release pull request uses the commit type `Release`.
- The `Release` workflow is the only way to publish. Someone starts it by hand on main, after Shawqi's yes. It checks the package, stages the new version, tags it and pushes the tag. It never runs on its own, so a merge spends no minutes on it.
- A staged version stays private until Shawqi approves it with his two-factor code, in the Staged Packages tab on npmjs.com or with `pnpm stage approve`. He can reject it there too.
- The workflow reads the npm token from the organization secret `NPM_TOKEN`, a stage-only token for the `@pcx.agency` scope, and only the stage step sees it. The token can't make a version live by itself.
- Staging needs PNPM 11.3.0 or later, so `packageManager` pins PNPM 11.29.0, as the dev kit does.
- `pnpm pack` and the release build the package first, through its `prepack` script. The npm page of the package shows its own README, `packages/design-system/README.md`.

## For the team

After cloning, run these three commands inside the repository, then start a new session. They switch on the team's plugins, which only the team can install.

```
claude plugin marketplace add pcx-agency/dev-kit --scope project
claude plugin install pcx@pcx-agency --scope project
claude plugin install copywriting@pcx-agency --scope project
```

## License

The code is open, under the MIT license, in [LICENSE](LICENSE). The name, the logo, and the brand copy stay PCX's, as [NOTICE](NOTICE) says. The package carries both files.
