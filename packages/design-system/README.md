# PCX design system

The design system of PCX, a web engineering agency that reviews, builds, and re-engineers websites, web applications, platforms, and digital products. The package holds the color, typography and layout tokens, the Tailwind CSS theme made from them, the graphic devices, the code font, the logo and the components. Each component started from ShadCN on Base UI and was rewritten onto the tokens.

It ships JavaScript with its types.

## Install

The package needs React and Tailwind CSS, at the versions its `package.json` lists under `peerDependencies`.

```
pnpm add --save-exact @pcx.agency/design-system
```

In the global stylesheet, import Tailwind CSS first, then the four stylesheets of the package, in this order:

```css
@import "tailwindcss";
@import "@pcx.agency/design-system/theme.css";
@import "@pcx.agency/design-system/fonts.css";
@import "@pcx.agency/design-system/devices.css";
@import "@pcx.agency/design-system/components.css";
```

Then name the theme on the root element, as `dark` or `light`:

```html
<html lang="en" data-theme="dark"></html>
```

## Use a component

Import each component by its file:

```tsx
import { Button } from "@pcx.agency/design-system/components/button";

export const StartProject = function StartProject() {
  return <Button>Start a project</Button>;
};
```

Color comes from a role, such as `text-ink`, `bg-ground` and `border-line`. Type comes from a text style, such as `text-title`. Both follow the theme.

## Read a token

- `@pcx.agency/design-system/color`, `/typography` and `/layout` give the values to a script.
- `@pcx.agency/design-system/tokens/*` gives the token files, in the Design Tokens Community Group format.
- `@pcx.agency/design-system/code-themes/dark` and `/light` give the code theme, in the color theme format of VS Code, which Shiki reads as it is.

## Fonts

Gilroy, the typeface of every word, is commercial, so it isn't in the package. Without its licensed files, the words fall back to the system font. JetBrains Mono, the code font, is free under the SIL Open Font License and comes with the package.

## Rules for coding agents

The rules a coding agent follows ship with the package. It reads them in `node_modules/@pcx.agency/design-system/source/rules.ts`, at the version the project installs. A script imports them as `agentRules` from `@pcx.agency/design-system/rules`.

## Accessibility

Every pair of words and ground that the package allows reaches WCAG AA in the light and the dark theme. A focus outline can be seen on every ground, and a control that stands alone takes a touch target of 44 pixels on a touch screen.

## Questions

Only the PCX team opens issues and pull requests. If you found a problem or have a question, write to shawqi@pcx.agency.

## License

The code is open, under the MIT license. The name, the logo, and the brand copy stay PCX's, as the NOTICE file says. The package carries both files.
