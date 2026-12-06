import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  text: string;
  // More of the head, below its text, such as a tag or a read-out.
  head?: ReactNode;
  // A flush body has no padding of its own, so what stands in it reaches the lines around the block.
  isFlush?: boolean;
  children: ReactNode;
};

const bodyPadding = "px-frame-padding py-14 max-tablet:pt-9";

// A flush body is a column, so a stage in it can grow to the height of the head beside it.
// Where the block stacks, the body starts under a line of its own.
const bodyFlush =
  "flex flex-col max-tablet:mt-9 max-tablet:border-t max-tablet:border-line";

// A block with a label column: the title and its text stay in view beside the body.
export const Section = function Section({
  id,
  title,
  text,
  head,
  isFlush = false,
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
          <p className="mt-3.5 text-small text-muted-ink max-tablet:max-w-[34em]">
            {text}
          </p>
          {head}
        </div>
      </div>
      <div className={`min-w-0 ${isFlush ? bodyFlush : bodyPadding}`}>
        {children}
      </div>
    </section>
  );
};

type TagProps = { children: ReactNode };

// A small outlined tag with a dot in the accent color.
export const Tag = function Tag({ children }: TagProps) {
  return (
    <p className="mt-5 inline-flex items-center gap-2 rounded-pill border border-strong-line py-[5px] pr-2.5 pl-2 label whitespace-nowrap">
      <i className="size-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
};

// A band of hatch across the column and its margins, between blocks.
export const Band = function Band() {
  return (
    <div className="rule -mx-frame-margin h-10 hatch" aria-hidden="true" />
  );
};
