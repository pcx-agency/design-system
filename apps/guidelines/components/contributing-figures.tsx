import { Badge } from "@pcx.agency/design-system/components/badge";
import { Card } from "@pcx.agency/design-system/components/card";
import {
  IconFile,
  IconSuccess,
} from "@pcx.agency/design-system/components/icons";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@pcx.agency/design-system/components/item";
import { Fragment } from "react";
import type { ReactNode } from "react";

import { CodeSnippet } from "./code-snippet";
import { contactAddress } from "./contact";
import {
  ExampleIconLead,
  ExampleIconMail,
  ExampleIconOwner,
} from "./example-icons";
import { inlineLink } from "./inline-link";
import { linesHolding } from "./package-code";
import { PartRow } from "./part-row";
import { founder } from "./pcx-people";
import { VersionChange } from "./version-change";

// A name from the code inside a sentence, in the code family, at the size of the words around it.
const inlineCode = "font-mono text-ink";

// A long path or command wraps anywhere, so a phone never scrolls sideways.
const wrapped = "[overflow-wrap:anywhere]";

// The tone of a mark: the owner in Digital Pink, the pink of the label that waits for him, the
// team in Electric Blue, and everyone outside it in the ink.
const tones = {
  owner: "bg-digital-pink-ink/quiet text-digital-pink-ink",
  team: "bg-electric-blue-ink/quiet text-electric-blue-ink",
  outside: "bg-ink/quiet text-ink",
} as const;

type PropsForRoleMark = {
  tone: keyof typeof tones;
  size?: "default" | "small";
  children: ReactNode;
};

// The mark of a role: its icon on a quiet field of its tone, at 24 pixels, or at 16 in a line.
export const RoleMark = function RoleMark({
  tone,
  size = "default",
  children,
}: PropsForRoleMark) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-control ${tones[tone]} ${size === "small" ? "size-6 [&_svg]:size-4" : "size-12 [&_svg]:size-6"}`}>
      {children}
    </span>
  );
};

type PropsForPerson = {
  mark: ReactNode;
  tone: keyof typeof tones;
  name: string;
  // What the person or the team does, in a few words.
  work: ReactNode;
};

// One mark of the figure: its icon, its name and what it does, from the start of its column.
const Person = function Person({ mark, tone, name, work }: PropsForPerson) {
  return (
    <div className="flex flex-col items-start border-t border-dashed border-line pt-6">
      <RoleMark tone={tone}>{mark}</RoleMark>
      <p className="mt-4 text-heading text-ink">{name}</p>
      <div className="mt-1 text-reading text-muted-ink">{work}</div>
    </div>
  );
};

// Who does what: the team opens issues and pull requests, the owner says yes before anything
// ships, and everyone else writes to the owner's address. The marks are icons of what each one
// does, in the blue of the team, the pink of the owner or the ink of everyone else.
export const WhoFigure = function WhoFigure() {
  return (
    <div className="grid grid-cols-3 gap-x-10 max-tablet:grid-cols-1 max-tablet:gap-y-10">
      <Person
        mark={<ExampleIconLead />}
        tone="team"
        name="The team"
        work="Opens issues and pull requests, and asks before anything goes public."
      />
      <Person
        mark={<ExampleIconOwner />}
        tone="owner"
        name={founder.name}
        work="Says yes before anything is merged or published."
      />
      <Person
        mark={<ExampleIconMail />}
        tone="outside"
        name="Everyone else"
        work={
          <Fragment>
            Writes to{" "}
            <a href={`mailto:${contactAddress}`} className={inlineLink}>
              {contactAddress}
            </a>{" "}
            with a question, a fault or an idea.
          </Fragment>
        }
      />
    </div>
  );
};

// The files that make up the Badge, each with what it holds.
const badgeFiles = [
  {
    path: "packages/design-system/source/components/badge.tsx",
    detail: "The part itself, on the tokens of PCX",
  },
  {
    path: "packages/design-system/source/components/badge-measures.ts",
    detail: "The numbers the page of the part shows",
  },
  {
    path: "packages/design-system/tests/badge.test.ts",
    detail: "The test that holds its classes to them",
  },
  {
    path: "apps/guidelines/app/components/badge/page.tsx",
    detail: "The page of the part on this website",
  },
];

// One part as the files it is made of, here the Badge.
export const PartFilesFigure = function PartFilesFigure() {
  return (
    <ItemGroup aria-label="The files of the Badge">
      {badgeFiles.map((file) => (
        <Item key={file.path}>
          <ItemMedia>
            <IconFile />
          </ItemMedia>
          <ItemContent>
            <ItemTitle className="min-w-0">
              {/* A long path wraps after a slash, and never inside a name. */}
              {file.path.split("/").map((piece, index) => (
                <Fragment key={`${index}-${piece}`}>
                  {index > 0 ? (
                    <Fragment>
                      /<wbr />
                    </Fragment>
                  ) : null}
                  {piece}
                </Fragment>
              ))}
            </ItemTitle>
            <ItemDescription>{file.detail}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
};

// What a change passes, in the order `check` runs it, each named by its script in the root
// `package.json`. The build of the package comes first in the real run, inside the first step.
export const commandsToCheck = [
  "typecheck",
  "lint",
  "format:check",
  "test",
  "build:website",
  "check:pages",
];

// How long each script takes in the run the figure pictures. The times are imagined, and the
// head of the figure calls it a sample.
const secondsImagined: Readonly<Record<string, number>> = {
  "typecheck": 20,
  "lint": 35,
  "format:check": 10,
  "test": 45,
  "build:website": 130,
  "check:pages": 280,
};

const secondsOf = function secondsOf(script: string): number {
  return secondsImagined[script] ?? 0;
};

const secondsInAll = commandsToCheck.reduce(
  (sum, script) => sum + secondsOf(script),
  0,
);

// Each script with its time and the moment it starts: the one before it has ended, because the
// check script runs them one after another.
const steps = commandsToCheck.map((script, index) => ({
  script,
  seconds: secondsOf(script),
  start: commandsToCheck
    .slice(0, index)
    .reduce((sum, before) => sum + secondsOf(before), 0),
}));

const secondsInMinute = 60;

// A time as a run of checks writes it: "35s", or "2m 10s" from a minute up.
const timeOf = function timeOf(seconds: number): string {
  const minutes = Math.floor(seconds / secondsInMinute);
  const rest = seconds % secondsInMinute;
  return minutes === 0
    ? `${String(rest)}s`
    : `${String(minutes)}m ${String(rest)}s`;
};

// The share of the whole run a time takes, for the bar of a script.
const shareOf = function shareOf(seconds: number): string {
  return `${String((seconds / secondsInAll) * 100)}%`;
};

// The state of a whole run, in its mark and its word, so it never leans on color alone.
const RunPassed = function RunPassed({ words }: { words: string }) {
  return (
    <p className="flex items-center gap-2 text-small font-semi-bold text-success-ink">
      <IconSuccess className="size-4 shrink-0" />
      {words}
    </p>
  );
};

// The word of the state of one check. Its mark leads the row.
const classesForPassed = "text-small font-semi-bold text-success-ink";

// One run of the check script as a run of checks shows it: each script with its state and its
// time, and a bar that starts where the one before it ends, so the order reads at a glance. On a
// phone a row takes two lines: the name with its state, then the bar with its time.
export const ChecksFigure = function ChecksFigure() {
  return (
    <Card className="gap-0 p-0">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-5 max-phone:px-5">
        <p className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
          <code className="text-code font-semi-bold text-ink">check</code>
          <span className="text-reading text-muted-ink">
            A sample run, one script after another
          </span>
        </p>
        <RunPassed words="Passed" />
      </div>
      <ol
        className="grid dash-top px-6 py-3 max-phone:px-5"
        aria-label="The scripts of the root package.json">
        {steps.map((step) => (
          <li
            key={step.script}
            className="grid grid-cols-[16px_minmax(0,2fr)_minmax(0,5fr)_auto_minmax(56px,auto)] items-center gap-x-4 py-3 max-phone:grid-cols-[16px_minmax(0,2fr)_auto] max-phone:gap-y-3">
            <IconSuccess className="size-4 text-success-ink" />
            <code className={`text-code text-ink ${wrapped}`}>
              {step.script}
            </code>
            <span
              className="relative h-1.5 rounded-pill bg-line max-phone:order-4 max-phone:col-start-2"
              aria-hidden="true">
              <span
                className="absolute inset-y-0 rounded-pill bg-success-ink"
                style={{
                  insetInlineStart: shareOf(step.start),
                  width: shareOf(step.seconds),
                }}
              />
            </span>
            <span
              className={`max-phone:order-2 max-phone:text-end ${classesForPassed}`}>
              Passed
            </span>
            <time
              dateTime={`PT${String(step.seconds)}S`}
              className="text-end text-small text-muted-ink tabular-nums max-phone:order-4">
              {timeOf(step.seconds)}
            </time>
          </li>
        ))}
      </ol>
      <p className="flex items-center justify-between gap-4 dash-top px-6 py-5 max-phone:px-5">
        <span className="text-small font-semi-bold text-ink">Total</span>
        <time
          dateTime={`PT${String(secondsInAll)}S`}
          className="text-small font-semi-bold text-ink tabular-nums">
          {timeOf(secondsInAll)}
        </time>
      </p>
    </Card>
  );
};

// The checks of the workflow on a pull request, by the names of its steps, in its order.
const checksOnChange = [
  "Run the project checks",
  "Check the tracked files",
  "Check the writing",
  "Check the numbers",
];

// One pull request, as GitHub shows it: the title, the state and the labels, the body that ends
// with the Review line, and the checks that ran on it. It is one card, and nothing in it has a
// box of its own.
export const FigureForChange = function FigureForChange() {
  return (
    <Card className="gap-0 p-0">
      <div className="grid gap-4 px-6 py-6 max-phone:px-5">
        <p className="text-heading text-balance text-ink">
          New: Add the Marker part to the package
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <Badge color="electric-blue" variant="soft" point>
            Open
          </Badge>
          <div className="flex min-w-0 items-center gap-2.5">
            <RoleMark tone="team" size="small">
              <ExampleIconLead />
            </RoleMark>
            <p className={`min-w-0 text-reading text-muted-ink ${wrapped}`}>
              <span className="font-semi-bold text-ink">The team</span> wants to
              merge{" "}
              <code className="text-code text-ink">add-the-marker-part</code>{" "}
              into <code className="text-code text-ink">main</code>
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 label">Labels</span>
          <Badge color="ink" variant="outline">
            Enhancement
          </Badge>
        </div>
      </div>
      <div className="grid gap-5 dash-top px-6 py-6 max-phone:px-5">
        <div className="grid gap-2">
          <p className="text-sub-heading text-ink">What this changes</p>
          <p className="text-reading text-pretty text-muted-ink">
            Adds the Marker part on the tokens of PCX, with its numbers, its
            test and its page.
          </p>
        </div>
        <p className="text-reading text-pretty text-muted-ink">
          <span className="font-semi-bold text-ink">Review:</span> CodeRabbit
          found nothing to change.
        </p>
      </div>
      <div className="grid gap-3 dash-top px-6 py-6 max-phone:px-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="label">Checks</p>
          <RunPassed words="All four passed" />
        </div>
        <ul className="grid" aria-label="The checks of the pull request">
          {checksOnChange.map((check) => (
            <li
              key={check}
              className="flex items-center justify-between gap-4 py-2">
              <span className="flex min-w-0 items-center gap-2 text-body text-ink">
                <IconSuccess className="size-4 shrink-0 text-success-ink" />
                {check}
              </span>
              <span className={classesForPassed}>Passed</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
};

// A real ChangeSet of the PCX checks package, the one that held PCX's versions to the number
// rule, and the lines its release wrote, as they stand.
const changeSet = `---
"@pcx.agency/checks": minor
---

The numbers check judges the version a \`package.json\` or a \`plugin.json\` gives itself by its last digit, so every PCX version ends in 0, 2, 4, 6, 8 or 5.`;

const changeLog = `## 0.5.0

### Minor Changes

- 786fd7c: The numbers check judges the version a \`package.json\` or a \`plugin.json\` gives itself by its last digit, so every PCX version ends in 0, 2, 4, 6, 8 or 5.
- 9a39985: The writing check has a rule that is new: “WorkSpace”, “MarkDown” and “StyleSheet” are written with those capitals, or all in lowercase, or all in uppercase.`;

const linesOf = function linesOf(
  code: string,
  text: string,
  variant: "highlighted" | "added",
) {
  return Object.fromEntries(
    linesHolding(code, text).map((line) => [line, variant] as const),
  );
};

// One ChangeSet on its way to a release, each part named beside it: the file with its front
// matter and its line, the version the release reaches, and the change log it writes, where the
// same line stands under the version with the commit that brought it. It stands on the ground of
// the page, so the two code blocks are the only boxes.
export const ChangesetFigure = function ChangesetFigure() {
  return (
    <article aria-label="A ChangeSet and its release">
      <PartRow name="The ChangeSet">
        <p className="text-reading text-pretty text-ink">
          One file in <code className={inlineCode}>.changeset/</code>, written
          with the change. Its front matter names the package and the kind of
          change, and its line is what a reader of the release sees.
        </p>
        <CodeSnippet
          className="mt-6"
          title=".changeset/own-versions.md"
          label="the ChangeSet"
          language="markdown"
          isWrapping
          marks={linesOf(changeSet, "The numbers check", "highlighted")}
          code={changeSet}
        />
        <dl className="mt-6 grid grid-cols-2 gap-6 max-phone:grid-cols-1 max-phone:gap-4">
          <div>
            <dt className="label">Package</dt>
            <dd className="mt-1.5 font-mono text-code text-ink">
              @pcx.agency/checks
            </dd>
          </div>
          <div>
            <dt className="label">Kind</dt>
            <dd className="mt-1.5 font-mono text-code text-ink">minor</dd>
          </div>
        </dl>
      </PartRow>
      <PartRow name="The release">
        <VersionChange
          before="0.4.0"
          after="0.5.0"
          ink="text-electric-blue-ink"
        />
        <p className="mt-4 text-reading text-pretty text-ink">
          <code className={inlineCode}>changeset version</code> raises the
          package by the largest kind its ChangeSets hold. A minor release ends
          in 0, as every version of PCX ends in an even digit or 5.
        </p>
      </PartRow>
      <PartRow name="The change log">
        <p className="text-reading text-pretty text-ink">
          The line moves under the version, with the commit that brought it,
          beside every other ChangeSet of the release.
        </p>
        <CodeSnippet
          className="mt-6"
          title="packages/checks/CHANGELOG.md"
          label="the change log of the release"
          language="markdown"
          isWrapping
          marks={linesOf(changeLog, "786fd7c", "highlighted")}
          code={changeLog}
        />
      </PartRow>
    </article>
  );
};
