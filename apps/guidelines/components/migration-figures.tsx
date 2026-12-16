import { Badge } from "@pcx.agency/design-system/components/badge";
import { Card } from "@pcx.agency/design-system/components/card";
import { Fragment } from "react";

import { CodeSnippet } from "./code-snippet";
import { linesHolding } from "./package-code";
import { PartRow } from "./part-row";
import { VersionChange } from "./version-change";

// A name from the code inside a sentence, in the code family, at the size of the words around it.
const inlineCode = "font-mono text-ink";

// The four things a project reads, each with a real name from the package, and what a change
// to it does to the project.
export const BreaksFigure = function BreaksFigure() {
  const things = [
    {
      kind: "A path",
      color: "electric-blue",
      name: "@pcx.agency/design-system/components/pop-up",
      effect:
        "A path in exports is removed or moved, and an import stops finding its file.",
    },
    {
      kind: "A prop",
      color: "deep-tech-purple",
      name: "isLive",
      effect:
        "A prop of the Empty part takes other values, and a screen reader hears other news.",
    },
    {
      kind: "A token",
      color: "digital-pink",
      name: "--role-focus",
      effect:
        "A color role takes another name, and the outline of every focused part is lost.",
    },
    {
      kind: "A part",
      color: "innovation-yellow",
      name: "Alert",
      effect:
        "A part takes another default, and a message stands in a status nobody chose.",
    },
  ] as const;
  return (
    <ul className="grid grid-cols-2 gap-5 max-tablet:grid-cols-1">
      {things.map((thing) => (
        <li key={thing.kind} className="flex min-w-0">
          <Card className="w-full min-w-0 items-start p-5">
            <Badge point color={thing.color}>
              {thing.kind}
            </Badge>
            <code className="max-w-full code text-ink">
              {/* A long path may wrap after a slash, and never inside a name. */}
              {thing.name.split("/").map((piece, index) => (
                <Fragment key={piece}>
                  {index > 0 ? (
                    <Fragment>
                      /<wbr />
                    </Fragment>
                  ) : null}
                  <span className="whitespace-nowrap">{piece}</span>
                </Fragment>
              ))}
            </code>
            <p className="text-reading text-muted-ink">{thing.effect}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
};

// The change the note is about: the prop the Alert takes today, removed, and the one an
// imagined release gives it, added.
const change = `<Alert status="error" isUrgent>
<Alert status="error" isInterrupting>
  <AlertTitle>Your payment didn’t go through</AlertTitle>
</Alert>`;

const changeMarks = Object.fromEntries([
  ...linesHolding(change, "isUrgent").map((line) => [line, "removed"] as const),
  ...linesHolding(change, "isInterrupting").map(
    (line) => [line, "added"] as const,
  ),
]);

// A note for one imagined major release, as the change log shows it: its kind and version and
// its title, then the four parts of the form in their order, each named beside it, so the form
// teaches itself. The code shows the old form as a removed line and the new form as an added
// one. It stands on the ground of the page, so the code block is the only box.
export const NoteFigure = function NoteFigure() {
  return (
    <article aria-label="A sample migration note">
      <PartRow name="The release">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Badge variant="solid" color="digital-pink">
            Major
          </Badge>
          <span className="font-mono text-code text-muted-ink">1.0.0</span>
        </div>
        <h3 className="mt-4 text-title text-balance text-ink">
          An alert that interrupts says so by its prop
        </h3>
      </PartRow>
      <PartRow name="What changed">
        <p className="text-reading text-pretty text-ink">
          An alert that interrupts a screen reader takes{" "}
          <code className={inlineCode}>isInterrupting</code> in place of{" "}
          <code className={inlineCode}>isUrgent</code>.
        </p>
        <p className="mt-3 text-reading text-pretty text-muted-ink">
          <span className="font-semi-bold text-ink">Why: </span>
          urgency is how an alert looks, and interrupting is what a screen
          reader does with it, so the prop is named for what it does.
        </p>
      </PartRow>
      <PartRow name="Who it touches">
        <p className="text-reading text-pretty text-ink">
          Every project that sets <code className={inlineCode}>isUrgent</code>{" "}
          on an Alert.
        </p>
      </PartRow>
      <PartRow name="What to do">
        <p className="text-reading text-pretty text-ink">
          Set the new prop in place of the old one on every alert that must
          interrupt.
        </p>
        <CodeSnippet
          className="mt-6"
          title="components/checkout.tsx"
          label="the alert, before and after"
          language="tsx"
          marks={changeMarks}
          code={change}
        />
      </PartRow>
      <PartRow name="How to check">
        <p className="text-reading text-pretty text-ink">
          Run the type check: it names every Alert that still sets{" "}
          <code className={inlineCode}>isUrgent</code>. Then listen to one error
          with a screen reader, and it interrupts what it was reading.
        </p>
      </PartRow>
    </article>
  );
};

type Release = {
  name: string;
  ink: string;
  before: string;
  after: string;
  detail: string;
};

// Three imagined releases, one after the other, so each starts where the one before it ends.
// A patch moves on to the next patch that ends in 0, 2, 4, 6, 8 or 5, and a minor or a major
// release ends in 0.
const releases: readonly Release[] = [
  {
    name: "Patch",
    ink: "text-electric-blue-ink",
    before: "0.3.0",
    after: "0.3.2",
    detail: "A fix, with no change to what a project writes.",
  },
  {
    name: "Minor",
    ink: "text-deep-tech-purple-ink",
    before: "0.3.2",
    after: "0.4.0",
    detail: "A new part, token or option that breaks nothing.",
  },
  {
    name: "Major",
    ink: "text-digital-pink-ink",
    before: "0.4.0",
    after: "1.0.0",
    detail: "A breaking change, and so a migration note.",
  },
];

// One release to a row: the version it leaves and the one it reaches, on one line in the code
// family, then, apart from it by a hairline, its kind and what that kind means.
export const VersionsFigure = function VersionsFigure() {
  return (
    <ul className="grid gap-6">
      {releases.map((release) => (
        <li
          key={release.name}
          className="grid grid-cols-[minmax(0,6fr)_minmax(0,4fr)] rounded-control border border-line max-tablet:grid-cols-1">
          <div className="flex items-center justify-center px-10 py-10 max-phone:px-6 max-phone:py-8">
            <VersionChange
              before={release.before}
              after={release.after}
              ink={release.ink}
            />
          </div>
          <div className="flex flex-col justify-center gap-3 border-l border-line px-10 py-10 max-tablet:border-t max-tablet:border-l-0 max-phone:px-6 max-phone:py-8">
            <p
              className={`flex items-center gap-2.5 text-heading ${release.ink}`}>
              <i className="point" aria-hidden="true" />
              {release.name}
            </p>
            <p className="text-reading text-pretty text-muted-ink">
              {release.detail}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};
