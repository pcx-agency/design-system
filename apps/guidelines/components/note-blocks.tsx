import { Fragment } from "react";
import type { ReactNode } from "react";

import { CodeSnippet } from "./code-snippet";
import { InlineText } from "./inline-text";
import { RuleList } from "./rule-list";
import { Section, Subheading } from "./section";

// A term with its words, as a row of a list.
export type NoteRow = { term: string; detail: string };

// A piece of the body of a note: words, rules as large statements, rows of a term and its
// words, a block of code, or steps in order. A heading, when a piece has one, stands over it.
export type NoteBlock =
  | { kind: "text"; heading?: string; text: string }
  | { kind: "rules"; heading?: string; rules: readonly string[] }
  | { kind: "rows"; heading?: string; rows: readonly NoteRow[] }
  | { kind: "steps"; heading?: string; rows: readonly NoteRow[] }
  // A demonstration of its own, drawn on the ground of the page with no stage around it.
  | { kind: "content"; heading?: string; content: ReactNode }
  | {
      kind: "code";
      heading?: string;
      // The name over the code, a file or a language, and the language it is read in.
      label: string;
      language: string;
      code: string;
    };

// The demonstration of a section: its rule at work, built from the parts of the package, with a
// few words under it that say what it shows. Only the right form is ever shown.
export type NoteFigureData = {
  caption: string;
  content: ReactNode;
  // True when it only pictures a moment, such as a focus held on, so a screen reader passes it
  // by and nothing in it takes a press.
  isPicture?: boolean;
};

export type NoteSectionData = {
  id: string;
  title: string;
  text: string;
  figure?: NoteFigureData;
  blocks: readonly NoteBlock[];
};

type NoteSectionsProps = { sections: readonly NoteSectionData[] };

const rowClasses =
  "grid grid-cols-[minmax(0,2fr)_minmax(0,5fr)] gap-x-6 gap-y-1.5 py-5 first:pt-0 last:pb-0 max-tablet:grid-cols-1";

// Rows of a term and its words, with dashed lines between them.
const Rows = function Rows({
  rows,
  className,
}: {
  rows: readonly NoteRow[];
  className: string;
}) {
  return (
    <dl className={`dash-between ${className}`}>
      {rows.map((row) => (
        <div key={row.term} className={rowClasses}>
          <dt className="text-heading text-balance text-ink">{row.term}</dt>
          <dd className="text-reading text-pretty text-muted-ink">
            <InlineText text={row.detail} />
          </dd>
        </div>
      ))}
    </dl>
  );
};

// Steps in order, each on a point that stands on the middle line of its name, with dashed lines
// between them.
const Steps = function Steps({
  rows,
  className,
}: {
  rows: readonly NoteRow[];
  className: string;
}) {
  return (
    <ol className={`dash-between ${className}`}>
      {rows.map((row) => (
        <li
          key={row.term}
          className="grid grid-cols-[24px_minmax(0,2fr)] items-center gap-x-2 gap-y-1.5 py-5 first:pt-0 last:pb-0">
          <i className="point flex-none text-frame-ink" aria-hidden="true" />
          <h3 className="text-heading text-ink">{row.term}</h3>
          <p className="col-start-2 text-reading text-pretty text-muted-ink">
            <InlineText text={row.detail} />
          </p>
        </li>
      ))}
    </ol>
  );
};

// The demonstration, first in the body of its section. It stands on the ground of the page,
// with no stage around it, so a figure that draws a card of its own is never a card inside a
// card. Its caption stands on a line under it.
const NoteFigure = function NoteFigure({
  caption,
  content,
  isPicture = false,
}: NoteFigureData) {
  return (
    <figure className="mb-14 max-tablet:mb-12">
      {/* A picture is inert: it takes no focus and no press, and a screen reader passes it
          by. `aria-hidden` says the same to a browser too old to know `inert`. */}
      <div
        className="min-w-0"
        inert={isPicture || undefined}
        aria-hidden={isPicture || undefined}>
        {content}
      </div>
      <figcaption className="mt-6 flex items-center gap-2.5 border-t border-dashed border-line pt-4 label">
        <i className="point flex-none text-highlight" aria-hidden="true" />
        {caption}
      </figcaption>
    </figure>
  );
};

const NoteBody = function NoteBody({
  block,
  className,
}: {
  block: NoteBlock;
  className: string;
}) {
  switch (block.kind) {
    case "text":
      return (
        <p
          className={`max-w-[34em] text-reading text-pretty text-muted-ink ${className}`}>
          <InlineText text={block.text} />
        </p>
      );
    case "rules":
      return <RuleList rules={block.rules} className={className} />;
    case "rows":
      return <Rows rows={block.rows} className={className} />;
    case "steps":
      return <Steps rows={block.rows} className={className} />;
    case "content":
      return <div className={className}>{block.content}</div>;
    case "code":
      return (
        <CodeSnippet
          title={block.label}
          label={block.label}
          language={block.language}
          code={block.code}
          className={className}
        />
      );
  }
};

// The sections of a note page, each a block with its label column, its demonstration first.
// Every block after the first has a heading, which stands over it and keeps the room above. The
// pieces are children of the body itself, so a short list isn't taken for a block that stands
// off its middle.
export const NoteSections = function NoteSections({
  sections,
}: NoteSectionsProps) {
  return (
    <Fragment>
      {sections.map((section) => (
        <Section
          key={section.id}
          id={section.id}
          title={section.title}
          text={section.text}>
          {section.figure ? <NoteFigure {...section.figure} /> : null}
          {section.blocks.map((block, index) => (
            <Fragment key={block.heading ?? `${block.kind}-${String(index)}`}>
              {block.heading ? <Subheading>{block.heading}</Subheading> : null}
              <NoteBody block={block} className={block.heading ? "mt-6" : ""} />
            </Fragment>
          ))}
        </Section>
      ))}
    </Fragment>
  );
};
