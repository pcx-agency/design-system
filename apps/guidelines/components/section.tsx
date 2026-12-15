import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  // A sentence or two on what the section shows, where the title doesn't say it all.
  text?: ReactNode;
  // More of the head, below its text, such as a read-out.
  head?: ReactNode;
  // A flush body has no padding of its own, so what stands in it reaches the lines around the
  // block.
  isFlush?: boolean;
  // A centered body holds an example with a size of its own, such as a form, a button or a
  // trail, in the middle of the block. An example that stretches needs no such body: it takes
  // the full width. Either way no room stands empty at one side of an example. What stands in
  // a centered body is as wide as its content, so a form in it says `w-full` with its cap.
  isCentered?: boolean;
  children: ReactNode;
};

const bodyPadding = "px-frame-padding py-14 max-tablet:pt-9";

// A flush body is a column, so a stage in it can grow to the height of the head beside it.
// Where the block stacks, the body starts under a line of its own.
const bodyFlush =
  "flex flex-col max-tablet:mt-9 max-tablet:border-t max-tablet:border-line";

// A centered body is a column too, with what it holds in its middle, both ways.
const bodyCentered = "flex flex-col items-center justify-center";

// A block with a label column: the title and its text stay in view beside the body.
export const Section = function Section({
  id,
  title,
  text,
  head,
  isFlush = false,
  isCentered = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className="rule grid grid-cols-[minmax(264px,2fr)_minmax(0,6fr)] max-tablet:block"
      aria-labelledby={`${id}-title`}>
      <div className="border-r border-line px-frame-padding py-14 max-tablet:border-r-0 max-tablet:pb-0">
        <div className="sticky top-[calc(var(--frame-bar)+40px)] max-tablet:static">
          <h2 id={`${id}-title`} className="text-title text-ink">
            {title}
          </h2>
          {text === undefined ? null : (
            <p className="mt-3.5 text-reading text-pretty text-muted-ink max-tablet:max-w-[34em]">
              {text}
            </p>
          )}
          {head}
        </div>
      </div>
      <div
        className={`min-w-0 ${isFlush ? bodyFlush : bodyPadding} ${isCentered ? bodyCentered : ""}`}>
        {children}
      </div>
    </section>
  );
};

// A band of hatch across the column and its margins, between blocks.
export const Band = function Band() {
  return (
    <div className="rule -mx-frame-margin h-10 hatch" aria-hidden="true" />
  );
};

type SubheadingProps = { children: ReactNode };

// A heading inside the body of a section, over a list of its own, such as "States". It keeps
// room above it wherever something stands before it. Every one after the first also stands
// under a line, so the lists read apart: the first is the first heading of its level among its
// siblings, whatever stands before it.
export const Subheading = function Subheading({ children }: SubheadingProps) {
  return (
    <h3 className="border-line text-heading text-ink not-first:mt-14 not-first-of-type:border-t not-first-of-type:pt-10">
      {children}
    </h3>
  );
};

type PropsForWideHead = {
  id: string;
  title: string;
  // A sentence or two on what the section shows, where it has them.
  text?: ReactNode;
  // More of the head, below its text.
  children?: ReactNode;
};

// The head of a section over the full width of the column, with no label column beside the
// body, as on the Brand core page: the title, and its text under it.
export const WideHead = function WideHead({
  id,
  title,
  text,
  children,
}: PropsForWideHead) {
  return (
    <div className="px-frame-padding pt-14 pb-12 max-tablet:pt-10 max-tablet:pb-9">
      <h2 id={`${id}-title`} className="text-title text-ink">
        {title}
      </h2>
      {text === undefined ? null : (
        <p className="mt-3.5 max-w-[34em] text-reading text-pretty text-muted-ink">
          {text}
        </p>
      )}
      {children}
    </div>
  );
};

type PropsForWidePart = {
  title: string;
  // A sentence or two on the part, where it has them.
  text?: ReactNode;
  // More of the head, below its text.
  children?: ReactNode;
};

// The head of a part inside a wide section, such as its rules, under a line of its own.
export const WidePart = function WidePart({
  title,
  text,
  children,
}: PropsForWidePart) {
  return (
    <div className="border-t border-line px-frame-padding pt-12 pb-10 max-tablet:pt-9 max-tablet:pb-8">
      <h3 className="text-title text-ink">{title}</h3>
      {text === undefined ? null : (
        <p className="mt-3.5 max-w-[34em] text-reading text-pretty text-muted-ink">
          {text}
        </p>
      )}
      {children}
    </div>
  );
};

type PropsForStripHead = {
  title: string;
  // A few words at the end of the strip, hidden on a phone.
  note?: ReactNode;
  // The level of the heading: a section level for a strip of its own, the level under it for
  // a group inside one.
  level: 2 | 3;
  // The id of the heading, for the section it names.
  id?: string;
  // The strip stands under a line of its own, as a group inside a strip does.
  hasRule?: boolean;
};

// The head of a strip over a wide block: its title in the ink and a few words at the end.
export const StripHead = function StripHead({
  title,
  note,
  level,
  id,
  hasRule = false,
}: PropsForStripHead) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <div
      className={`flex h-14 items-center justify-between gap-4 px-frame-padding ${hasRule ? "rule" : ""}`}>
      <Heading id={id} className="label text-ink">
        {title}
      </Heading>
      {note === undefined ? null : (
        <p className="label max-phone:hidden">{note}</p>
      )}
    </div>
  );
};

type PropsForStripSection = {
  id: string;
  title: string;
  // A few words at the end of the strip.
  note?: ReactNode;
  children: ReactNode;
};

// A block with a strip over a wide body that has no label column, as the Library of the
// Illustration page and the blocks of the Cinematic page have.
export const StripSection = function StripSection({
  id,
  title,
  note,
  children,
}: PropsForStripSection) {
  return (
    <section id={id} className="rule" aria-labelledby={`${id}-title`}>
      <StripHead id={`${id}-title`} title={title} note={note} level={2} />
      {children}
    </section>
  );
};
