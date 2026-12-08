import { Badge } from "@pcx-agency/design-system/components/badge";
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  text: string;
  // More of the head, below its text, such as a tag or a read-out.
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
      className="rule grid grid-cols-[minmax(264px,3fr)_minmax(0,9fr)] max-tablet:block"
      aria-labelledby={`${id}-title`}>
      <div className="border-r border-line px-frame-padding py-14 max-tablet:border-r-0 max-tablet:pb-0">
        <div className="sticky top-[calc(var(--frame-bar)+40px)] max-tablet:static">
          <h2 id={`${id}-title`} className="text-title text-ink">
            {title}
          </h2>
          <p className="mt-3.5 text-small text-pretty text-muted-ink max-tablet:max-w-[34em]">
            {text}
          </p>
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

type TagProps = { children: ReactNode };

// A small outlined tag with a dot: the large badge, as a paragraph. The purple line, the muted
// letters and the yellow point are devices of the page, not colors of the badge, whose ink
// outline reads its own ink. So the tag sets all three itself, and the classes from outside win.
export const Tag = function Tag({ children }: TagProps) {
  return (
    <Badge
      render={<p />}
      size="large"
      point
      className="mt-5 border-(color:--role-strong-line) text-(color:--role-muted-ink) [--badge-dot:var(--role-accent)]">
      {children}
    </Badge>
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
