import {
  agentRules,
  type AgentRuleSection,
} from "@pcx.agency/design-system/rules";
import { Fragment } from "react";

import {
  BeforeDoneDemonstration,
  WordsDemonstration,
  ComponentsDemonstration,
  InstallationSteps,
  TokensDemonstration,
  WhereDemonstration,
} from "./claude-code-figures";
import { CodeSnippet } from "./code-snippet";
import type { NoteSectionData } from "./note-blocks";
import { NoteOpening } from "./note-opening";
import { Highlight } from "./opening";

const facts = [
  { term: "Reader", detail: "An agent" },
  { term: "Install", detail: "PNPM, exact" },
  { term: "Tokens", detail: "Never typed" },
  { term: "Parts", detail: "By file" },
  { term: "Numbers", detail: "Even or 5" },
  { term: "Before done", detail: "All checks" },
];

// The figure: the line an agent writes first, the import of a part by its file.
export const ClaudeCodeOpening = function ClaudeCodeOpening() {
  return (
    <NoteOpening
      title="Claude Code"
      lead={
        <Fragment>
          The rules for Claude Code, an entry point for coding agents: what an
          agent does to <Highlight>build with the system</Highlight>, and what
          it leaves alone.
        </Fragment>
      }
      facts={facts}
      caption="A part, imported by its file and used"
      figure={
        <div className="flex grow flex-col justify-center px-frame-padding py-8">
          <CodeSnippet
            title="page.tsx"
            label="a part, imported by its file"
            language="tsx"
            code={`import { Button } from
  "@pcx.agency/design-system/components/button";

<Button color="deep-tech-purple">
  Save the project
</Button>`}
          />
        </div>
      }
    />
  );
};

// The file an agent reads is plain text with straight apostrophes. The page sets them curly, as
// in its other words.
const setCurlyMarks = (words: string) =>
  words.replace(/(?<=\p{L})'(?=\p{L})/gu, "’");

// A section of the rules, from the file the package ships. The page draws each name, sentence
// and rule from there, so the page and the file an agent reads never differ.
const ruleSection = function ruleSection(
  id: AgentRuleSection["id"],
): AgentRuleSection {
  const section = agentRules.find((entry) => entry.id === id);
  if (section === undefined) {
    throw new Error(`The rules of the package have no section "${id}".`);
  }
  return {
    ...section,
    title: setCurlyMarks(section.title),
    summary: setCurlyMarks(section.summary),
    rules: section.rules.map(setCurlyMarks),
  };
};

const installation = ruleSection("installation");
const tokens = ruleSection("tokens");
const components = ruleSection("components");
const writtenCode = ruleSection("code-and-words");
const beforeDone = ruleSection("before-done");

// Each section shows its demonstration first, on the ground of the page, then its rules.
export const claudeCodeSections: readonly NoteSectionData[] = [
  {
    id: installation.id,
    title: installation.title,
    text: installation.summary,
    blocks: [
      { kind: "content", content: <InstallationSteps /> },
      {
        kind: "rules",
        heading: "The rules",
        rules: installation.rules,
      },
    ],
  },
  {
    id: tokens.id,
    title: tokens.title,
    text: tokens.summary,
    blocks: [
      { kind: "content", content: <TokensDemonstration /> },
      { kind: "rules", heading: "The rules", rules: tokens.rules },
    ],
  },
  {
    id: components.id,
    title: components.title,
    text: components.summary,
    blocks: [
      { kind: "content", content: <ComponentsDemonstration /> },
      { kind: "rules", heading: "The rules", rules: components.rules },
    ],
  },
  {
    id: writtenCode.id,
    title: writtenCode.title,
    text: writtenCode.summary,
    blocks: [
      { kind: "content", content: <WordsDemonstration /> },
      { kind: "rules", heading: "The rules", rules: writtenCode.rules },
    ],
  },
  {
    id: beforeDone.id,
    title: beforeDone.title,
    text: beforeDone.summary,
    blocks: [
      { kind: "content", content: <BeforeDoneDemonstration /> },
      { kind: "rules", heading: "The rules", rules: beforeDone.rules },
    ],
  },
  {
    id: "where-it-lives",
    title: "Where it lives",
    text: "The rules ship with the package, in one file an agent reads and this page shows.",
    blocks: [
      { kind: "content", content: <WhereDemonstration /> },
      {
        kind: "rows",
        heading: "Where an agent finds it",
        rows: [
          {
            term: "In a project",
            detail:
              "An agent reads `node_modules/@pcx.agency/design-system/source/rules.ts`, the rules of the version the project installs.",
          },
          {
            term: "In a script",
            detail:
              "The rules are data, imported from `@pcx.agency/design-system/rules` as `agentRules`: each section with its name, its sentence and its rules.",
          },
        ],
      },
    ],
  },
];
