import { Badge } from "@pcx.agency/design-system/components/badge";
import { Button } from "@pcx.agency/design-system/components/button";
import {
  ActionForCard,
  Card,
  DescriptionForCard,
  HeaderForCard,
  TitleForCard,
} from "@pcx.agency/design-system/components/card";
import { IconSuccess } from "@pcx.agency/design-system/components/icons";
import { Key } from "@pcx.agency/design-system/components/key";
import { agentRules } from "@pcx.agency/design-system/rules";
import { typography } from "@pcx.agency/design-system/typography";
import type { ReactNode } from "react";

import { CodeSnippet } from "./code-snippet";
import { commandsToCheck } from "./contributing-figures";
import { storyProjects } from "./project-story";
import { StepOnLine, StepsOnLine } from "./steps-on-line";

// The demonstrations of the Claude Code page. Each stands on the ground of the page, with no
// stage around it: the code block is the only box, and what the code draws stands beside it,
// drawn by the package itself.

const project = storyProjects.studio;

type PropsForPair = {
  code: ReactNode;
  // What the code draws, live.
  result: ReactNode;
  // The words over the result.
  label?: string;
};

// A piece of code and what it draws, side by side. Below the tablet the result stands under the
// code.
const Pair = function Pair({
  code,
  result,
  label = "What it draws",
}: PropsForPair) {
  return (
    <div className="grid grid-cols-[minmax(0,4fr)_minmax(0,2fr)] items-center gap-x-10 gap-y-6 max-tablet:grid-cols-1">
      <div className="min-w-0">{code}</div>
      <div className="grid justify-items-start gap-4">
        <p className="label">{label}</p>
        {result}
      </div>
    </div>
  );
};

const stylesheet = `@import "tailwindcss";
@import "@pcx.agency/design-system/theme.css";
@import "@pcx.agency/design-system/fonts.css";
@import "@pcx.agency/design-system/devices.css";
@import "@pcx.agency/design-system/components.css";`;

const firstPart = `import { Button } from
  "@pcx.agency/design-system/components/button";

<Button>Save the project</Button>`;

// The three steps from an empty project to the first part on its page.
export const InstallationSteps = function InstallationSteps() {
  return (
    <StepsOnLine label="The steps of the installation">
      <StepOnLine
        title="Add the package"
        text="Install it with PNPM, at an exact version.">
        <CodeSnippet
          title="Terminal"
          kind="terminal"
          label="the command that adds the package"
          language="bash"
          code="$ pnpm add --save-exact @pcx.agency/design-system"
        />
      </StepOnLine>
      <StepOnLine
        title="Import the stylesheets"
        text="In this order, after Tailwind CSS: the theme, the fonts, the devices and the components last.">
        <CodeSnippet
          title="globals.css"
          label="the stylesheets"
          language="css"
          code={stylesheet}
          hasLineNumbers
        />
      </StepOnLine>
      <StepOnLine
        title="Use a part"
        text="Import the part by its file, and it draws in the colors of the brand.">
        <Pair
          code={
            <CodeSnippet
              title="page.tsx"
              label="the first part"
              language="tsx"
              code={firstPart}
            />
          }
          result={<Button>Save the project</Button>}
        />
      </StepOnLine>
    </StepsOnLine>
  );
};

const tokensCode = `<header className="grid gap-1.5 border-b border-line pb-5">
  <h2 className="text-heading text-ink">${project.name}</h2>
  <p className="text-small text-muted-ink">Due ${project.due}</p>
</header>`;

type PropsForTheme = { theme: "dark" | "light" };

// The code of the tokens figure, drawn in one theme: the same classes, the shades of that theme.
// The head of a screen has no part of its own, so it is written with the classes. The Card
// around it holds the theme.
const ProjectHead = function ProjectHead({ theme }: PropsForTheme) {
  return (
    <Card data-theme={theme} className="bg-ground">
      <div className="grid gap-1.5 border-b border-line pb-5">
        <p className="text-heading text-ink">{project.name}</p>
        <p className="text-small text-muted-ink">Due {project.due}</p>
      </div>
    </Card>
  );
};

const heading = typography.styles.find((style) => style.key === "heading");
const small = typography.styles.find((style) => style.key === "small");

// What four of the classes hold. The sizes are read from the package, so none
// is typed here.
const tokenValues = [
  {
    utility: "text-heading",
    value: `${String(heading?.size)} pixels on a line of ${String(heading?.lineHeightPixels)}`,
  },
  {
    utility: "text-small",
    value: `${String(small?.size)} pixels on a line of ${String(small?.lineHeightPixels)}`,
  },
  {
    utility: "border-line",
    value: "The quiet line of each theme",
  },
  {
    utility: "text-ink",
    value: "Slate in each theme: the darkest on light, the lightest on dark",
  },
];

// One set of classes, drawn in both themes, and what four of them hold.
export const TokensDemonstration = function TokensDemonstration() {
  return (
    <div className="grid gap-12">
      <CodeSnippet
        title="project-head.tsx"
        label="the head of a screen"
        language="tsx"
        code={tokensCode}
      />
      <div className="grid gap-4">
        <p className="label">
          The same classes in both themes, with no hex code
        </p>
        <div
          className="grid grid-cols-2 gap-4 max-phone:grid-cols-1"
          inert
          aria-hidden="true">
          <ProjectHead theme="dark" />
          <ProjectHead theme="light" />
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-x-10 max-tablet:grid-cols-1">
        {tokenValues.map((entry) => (
          <div
            key={entry.utility}
            className="grid content-start gap-1.5 border-t border-dashed border-line py-5">
            <dt className="font-mono text-code text-ink">{entry.utility}</dt>
            <dd className="text-body text-muted-ink">{entry.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

const importsCode = `import { Badge } from "@pcx.agency/design-system/components/badge";
import { Button } from "@pcx.agency/design-system/components/button";
import { Key } from "@pcx.agency/design-system/components/key";`;

// Each line of code and the part it draws, live.
const uses: readonly { code: string; label: string; part: ReactNode }[] = [
  {
    code: `<Button color="deep-tech-purple">Save the project</Button>`,
    label: "the purple button",
    part: <Button color="deep-tech-purple">Save the project</Button>,
  },
  {
    code: `<Button variant="outline" size="small">Cancel</Button>`,
    label: "the small outline button",
    part: (
      <Button variant="outline" size="small">
        Cancel
      </Button>
    ),
  },
  {
    code: `<Badge color="electric-blue" variant="soft">In review</Badge>`,
    label: "the badge",
    part: (
      <Badge color="electric-blue" variant="soft">
        In review
      </Badge>
    ),
  },
  {
    code: `<Key sign="command" />`,
    label: "the key",
    part: <Key sign="command" />,
  },
];

// The imports of three parts, then each line of code beside the part it draws.
export const ComponentsDemonstration = function ComponentsDemonstration() {
  return (
    <div className="grid gap-10">
      <CodeSnippet
        title="page.tsx"
        label="the imports of three parts"
        language="tsx"
        code={importsCode}
      />
      <ul className="dash-between" aria-label="Each line and its part">
        {uses.map((use) => (
          <li
            key={use.code}
            className="grid grid-cols-[minmax(0,6fr)_minmax(0,2fr)] items-center gap-x-10 gap-y-4 py-5 first:pt-0 last:pb-0 max-tablet:grid-cols-1">
            <CodeSnippet
              size="small"
              label={use.label}
              language="tsx"
              code={use.code}
            />
            <div className="flex items-center">{use.part}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

const houseCode = `import { Fragment } from "react";

// The projects of a client, each on a row of its own.
export const ProjectList = function ProjectList({ projects }: ProjectListProps) {
  return (
    <Fragment>
      {projects.map((project) => (
        <ProjectRow key={project.name} project={project} />
      ))}
    </Fragment>
  );
};`;

const commitCode = "New: Add the Project list to the website.";

// The two layers of language, each with its reader, as Brand core gives them.
const layers = [
  {
    reader: "The owner reads",
    line: "You see a noticeable drop in mobile phone purchases after customers add your products to their carts.",
  },
  {
    reader: "Inside the product",
    line: "The issue occurs because the server-rendered HTML differs from the client-rendered HTML.",
  },
];

// Code in the style of the team, its commit message, and one finding in the two layers of
// language.
export const WordsDemonstration = function WordsDemonstration() {
  return (
    <div className="grid gap-12">
      <div className="grid gap-4">
        <CodeSnippet
          title="project-list.tsx"
          label="the project list"
          language="tsx"
          code={houseCode}
          hasLineNumbers
          marks={{ 4: "highlighted", 6: "highlighted" }}
        />
        <p className="text-reading text-pretty text-muted-ink">
          Picked out: names in full words, and the named Fragment.
        </p>
      </div>
      <div className="grid gap-4">
        <p className="label">The commit message</p>
        <CodeSnippet
          label="the commit message"
          language="text"
          code={commitCode}
        />
      </div>
      <div className="grid grid-cols-2 gap-x-12 gap-y-10 max-tablet:grid-cols-1">
        {layers.map((layer) => (
          <div
            key={layer.reader}
            className="border-t border-dashed border-line pt-5">
            <p className="label">{layer.reader}</p>
            <p className="mt-3 text-sub-heading text-ink">{layer.line}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// The scripts the `check` script runs, in its order, each passed, then the themes and the widths
// a page is seen in.
export const BeforeDoneDemonstration = function BeforeDoneDemonstration() {
  return (
    <div className="grid gap-12">
      <div className="grid gap-4">
        <p className="label">The scripts of the check, in order</p>
        <ol className="flex flex-wrap items-center gap-x-3 gap-y-3">
          {commandsToCheck.map((command) => (
            <li key={command}>
              <Badge variant="outline" color="ink" size="large">
                <IconSuccess className="size-4 text-success-ink" />
                <code className="font-mono">{command}</code>
              </Badge>
            </li>
          ))}
        </ol>
      </div>
      <div className="grid gap-4">
        <p className="label">Seen in both themes</p>
        <div className="grid grid-cols-2 gap-4 max-phone:grid-cols-1">
          {(["dark", "light"] as const).map((theme) => (
            <Card
              key={theme}
              data-theme={theme}
              className="bg-ground"
              inert
              aria-hidden="true">
              <HeaderForCard>
                <TitleForCard>{project.name}</TitleForCard>
                <ActionForCard>
                  <Badge color="electric-blue" variant="soft">
                    In review
                  </Badge>
                </ActionForCard>
                <DescriptionForCard>
                  Due {project.due}, led by {project.lead}
                </DescriptionForCard>
              </HeaderForCard>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

// The first section of the rules, as the file of the package writes it, so the code below is
// the file itself and not a copy typed by hand.
const firstSection = agentRules[0];

const rulesFile = firstSection
  ? `export const agentRules: readonly AgentRuleSection[] = [
  {
    id: ${JSON.stringify(firstSection.id)},
    title: ${JSON.stringify(firstSection.title)},
    summary: ${JSON.stringify(firstSection.summary)},
    rules: [
${firstSection.rules.map((rule) => `      ${JSON.stringify(rule)},`).join("\n")}
    ],
  },
  // And the sections after it.
];`
  : "";

const scriptCode = `import { agentRules } from "@pcx.agency/design-system/rules";

const titles = agentRules.map((section) => section.title);`;

// The file of the rules, its first section as the package writes it, and a script that reads
// it.
export const WhereDemonstration = function WhereDemonstration() {
  return (
    <div className="grid gap-6">
      <CodeSnippet
        title="packages/design-system/source/rules.ts"
        label="the rules file"
        language="typescript"
        code={rulesFile}
        isWrapping
      />
      <CodeSnippet
        title="script.ts"
        label="a script that reads the rules"
        language="typescript"
        code={scriptCode}
      />
    </div>
  );
};
