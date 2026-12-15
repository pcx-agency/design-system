// The rules a coding agent follows when it builds with the design system of PCX. It ships with
// the package, so a project holds the same rules as the version of the package it installs.
//
// It is data only. An agent reads this file as text: in a project at
// `node_modules/@pcx.agency/design-system/source/rules.ts`, and in this repository at
// `packages/design-system/source/rules.ts`. A script imports it from
// `@pcx.agency/design-system/rules`. The Claude Code page of the guidelines draws its rules from
// this same file, so the page and the file never differ.
//
// Each section has a name, one sentence that sums it up, and its rules. A word in backticks is
// code: a class, a file, a script or a property, written as the code writes it.

export type AgentRuleSection = {
  // The name of the section, as an anchor of the Claude Code page.
  id:
    "installation" | "tokens" | "components" | "code-and-words" | "before-done";
  title: string;
  // The sentence that sums the section up. An agent that reads only one line reads this one.
  summary: string;
  rules: readonly string[];
};

export const agentRules: readonly AgentRuleSection[] = [
  {
    id: "installation",
    title: "Installation",
    summary:
      "A project installs the package with PNPM, at an exact version, and reads its parts, tokens and rules from it.",
    rules: [
      "Next.js, React, TypeScript and Tailwind CSS, with PNPM as the package manager.",
      "The lock file is committed and formatted, and versions are exact.",
      "Gilroy is a commercial typeface. Its files never enter the repository, so an agent never adds them.",
    ],
  },
  {
    id: "tokens",
    title: "Tokens",
    summary:
      "A value that a token holds is never typed again. The token is the value.",
    rules: [
      "Color comes from a role, such as `text-ink`, `bg-ground` and `border-line`, never from a hex code.",
      "Type comes from a text style, such as `text-title`, never from a size and a weight.",
      "Space, the frame and the corners come from the utilities of the package, such as `px-frame-padding` and `rounded-control`.",
      "A script that needs a value reads it from the package, in `@pcx.agency/design-system/color`, `@pcx.agency/design-system/typography` or `@pcx.agency/design-system/layout`.",
      "A Tailwind CSS color is taken from Tailwind's own theme, never retyped by hand.",
      "Only the four brand colors and Slate do every job. An error takes Digital Pink and a warning takes Innovation Yellow, through the status roles.",
    ],
  },
  {
    id: "components",
    title: "Components",
    summary: "Build with a part before building a part.",
    rules: [
      "Import each part by its file, never from a folder.",
      "A part takes `variant`, `color` and `size`, where its page lists them. Read the page of the part before writing its properties.",
      "Join classes with `classNames`, from the `class-names` file of the package.",
      "A part that is missing is added through ShadCN's CLI, in a pull request of its own, as the Contributing page describes.",
      "No gradient, no glow and no shadow, anywhere. The logo is flat, in one color, and is never a background.",
    ],
  },
  {
    id: "code-and-words",
    title: "Code and words",
    summary:
      "The code an agent writes takes full words and numbers that are even or end in 5, and its words follow the writing rules.",
    rules: [
      "Full words for every name. Use the named `Fragment`, never the empty tag.",
      "Every number is even or ends in 5. An odd whole number is written in words in a text. In code it stands only where it can't change, such as a heading level, a ratio or a count, and the numbers check lists each one.",
      'Words a person reads follow the writing rules the checks hold: "can\'t", "website", "re-engineer" and never "rebuild", ShadCN, PNPM, "Linked In", "sub-heading", "ID", and American spelling. The voice is the one of Brand core.',
      "Words for an owner name what they see and what it costs. Words inside a product or a finding are exact and technical. The two are never mixed in one text.",
      'A commit message and a pull request title read "Type: summary", with a type of New, Update, Fix, Docs, Chore, Refactor, Test, Style, Performance, Build, Release or Revert.',
    ],
  },
  {
    id: "before-done",
    title: "Before it is done",
    summary: "An agent reports what it checked, and what it didn't.",
    rules: [
      "Run the `check` script with PNPM, and report any step that failed.",
      "Check a page in both themes and at the width of a desktop and of a phone, with no sideways scroll.",
      "Never claim what isn't tested, and say what was checked by hand and what wasn't.",
      "Don't commit design work until the owner of the project accepts it.",
    ],
  },
];
