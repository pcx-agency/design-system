import { typography } from "@pcx.agency/design-system/typography";
import type { CSSProperties, ReactNode } from "react";

import { inWords } from "./opening-facts";
import { Section } from "./section";

// The weights the system uses. The display weight points at one of them, so it isn't counted twice.
const ownWeights = typography.weights.filter((weight) => weight.alias === null);

type PartProps = {
  // The key of the text style, such as title.
  style: string;
  // Room above the part, as a class.
  space?: string;
  children: ReactNode;
};

// One part of the composition, with a note beside it that names its utility. The note stands
// level with the first line of the part, at the end of a dashed leader. Pointing at a part
// lifts its note. Where the note moves above its part, each part gets more room above it,
// so a note never crowds the text before it.
const Part = function Part({ style, space = "", children }: PartProps) {
  return (
    <div
      className={`group grid grid-cols-[minmax(0,1fr)_200px] items-start max-narrow:grid-cols-1 max-narrow:pt-5 max-narrow:first:pt-0 ${space}`}>
      <div className="min-w-0 pr-10 max-narrow:order-2 max-narrow:pr-0">
        {children}
      </div>
      <p
        className="flex h-(--first-line) items-center gap-3 code whitespace-nowrap text-muted-ink transition-colors duration-motion group-hover:text-ink max-narrow:order-1 max-narrow:mb-2 max-narrow:h-auto"
        style={
          {
            "--first-line": `var(--text-${style}--line-height)`,
          } as CSSProperties
        }>
        <i
          className="size-1.5 flex-none rounded-full bg-strong-line transition-colors duration-motion group-hover:bg-highlight"
          aria-hidden="true"
        />
        <i
          className="h-px w-7 flex-none dash-top max-narrow:hidden"
          aria-hidden="true"
        />
        text-{style}
      </p>
    </div>
  );
};

export const TypeInUse = function TypeInUse() {
  return (
    <Section
      id="in-use"
      title="In use"
      text="The styles together, as they meet on a page. Each part names the utility it is set in.">
      <Part style="label">
        <p className="text-label text-action uppercase">Brand guidelines</p>
      </Part>
      <Part style="title" space="mt-3">
        <h3 className="text-title text-balance text-ink">
          {inWords(ownWeights.length)} weights, one family
        </h3>
      </Part>
      <Part style="lead" space="mt-4">
        <p className="max-w-measure text-lead text-muted-ink">
          A page opens with one sentence, set larger, that says what the page
          holds.
        </p>
      </Part>
      <Part style="body" space="mt-6">
        <p className="max-w-[36em] text-body text-soft-ink">
          Running text follows in the body style. Sizes and line heights step on
          even pixels, so the page keeps one rhythm from the top to the bottom.
        </p>
      </Part>
      <Part style="heading" space="mt-10">
        <h4 className="text-heading text-ink">The name of a thing</h4>
      </Part>
      <Part style="sub-heading" space="mt-1">
        <p className="text-sub-heading text-soft-ink">A short heading</p>
      </Part>
      <Part style="small" space="mt-4">
        <p className="max-w-[36em] text-small text-muted-ink">
          Notes and captions take the small style.
        </p>
      </Part>
      <Part style="code" space="mt-5">
        <p className="code">font-extra-bold</p>
      </Part>
    </Section>
  );
};
