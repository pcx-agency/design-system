import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  text: string;
  // More of the head, below its text, such as a tag or a read-out.
  head?: ReactNode;
  children: ReactNode;
};

// A block with a label column: the title and its text stay in view beside the body.
export const Section = function Section({
  id,
  title,
  text,
  head,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className="rule grid grid-cols-[minmax(264px,3fr)_minmax(0,9fr)] max-tablet:block"
      aria-labelledby={`${id}-title`}>
      <div className="border-r border-line px-(--pad) py-14 max-tablet:border-r-0 max-tablet:pb-0">
        <div className="sticky top-[calc(var(--bar)+40px)] max-tablet:static">
          <h2
            id={`${id}-title`}
            className="text-[34px] leading-[38px] font-bold tracking-[-0.03em] text-ink max-tablet:text-[30px] max-tablet:leading-[34px]">
            {title}
          </h2>
          <p className="mt-3.5 text-[15px] leading-6 text-muted-ink max-tablet:max-w-[34em]">
            {text}
          </p>
          {head}
        </div>
      </div>
      <div className="min-w-0 px-(--pad) py-14 max-tablet:pt-9">{children}</div>
    </section>
  );
};

type TagProps = { children: ReactNode };

// A small outlined tag with a dot in the accent color.
export const Tag = function Tag({ children }: TagProps) {
  return (
    <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-strong-line py-[5px] pr-2.5 pl-2 label whitespace-nowrap">
      <i className="size-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
};

// A band of hatch across the column and its margins, between blocks.
export const Band = function Band() {
  return <div className="rule -mx-(--gutter) h-10 hatch" aria-hidden="true" />;
};
