import { color } from "@pcx-agency/design-system/color";
import type { ReactNode } from "react";

import { ComponentStage } from "./component-stage";
import { OpeningFacts } from "./opening-facts";
import type { OpeningFact } from "./opening-facts";

// The line over the title: a dot of each brand color, then the name of the guidelines.
const Kicker = function Kicker() {
  return (
    <p className="flex items-center gap-3 label text-soft-ink">
      <span className="inline-flex gap-[3px]" aria-hidden="true">
        {color.brands.map((brand) => (
          <i
            key={brand.key}
            className="size-2.5 rounded-full inner-ring"
            style={{ backgroundColor: brand.css }}
          />
        ))}
      </span>
      Brand guidelines
    </p>
  );
};

const classesForLead = "max-w-[30em] text-lead text-muted-ink";

type OpeningProps = {
  // The name of the page, as its only first-level heading.
  title: string;
  // A sentence or two on what the page holds. A Highlight may mark a few words of it.
  lead: ReactNode;
  // The strip of six facts under the opening.
  facts: readonly OpeningFact[];
  // The figure in the second column: a PartFigure, or a figure of the page's own.
  figure: ReactNode;
  // The title stands in the first column, in the larger display style, with the lead under
  // it, beside a figure as tall as both. The Color and Layout pages open this way. Otherwise
  // the title takes the full row, and the lead and the figure share the row under it.
  isTitleBeside?: boolean;
};

// The opening of a page: the kicker, the title, the lead, the figure and the facts.
export const Opening = function Opening({
  title,
  lead,
  facts,
  figure,
  isTitleBeside = false,
}: OpeningProps) {
  if (isTitleBeside) {
    return (
      <section className="grid grid-cols-2 items-stretch max-tablet:block">
        <div className="col-start-1 px-frame-padding pt-22 pb-19 max-tablet:pt-16 max-tablet:pb-12">
          <Kicker />
          <h1 className="mt-7 -ml-[0.05em] text-display-large text-ink">
            {title}
          </h1>
          <p className={`mt-9 ${classesForLead}`}>{lead}</p>
        </div>
        {figure}
        <OpeningFacts facts={facts} />
      </section>
    );
  }
  return (
    <section className="grid grid-cols-2 items-stretch max-tablet:block">
      {/* A long title takes the full row, so it stands as large as a short one does beside
          its figure. */}
      <div className="col-span-full px-frame-padding pt-22 pb-12 max-tablet:pt-16 max-tablet:pb-9">
        <Kicker />
        {/* The display style is sized by the width of this block, so the long title always
            fits. */}
        <div className="@container">
          <h1 className="mt-7 -ml-[0.05em] text-display text-ink">{title}</h1>
        </div>
      </div>
      <div className="col-start-1 flex flex-col justify-end border-t border-line px-frame-padding py-10 max-tablet:py-8">
        <p className={classesForLead}>{lead}</p>
      </div>
      {figure}
      <OpeningFacts facts={facts} />
    </section>
  );
};

type PartFigureProps = {
  // What the figure shows, in the label style under it.
  caption: string;
  // The guides touch the part, for a part shown enlarged.
  isTight?: boolean;
  // The height of the stage, as a class, for a part that needs more than the 280 pixels of
  // every other figure: a drawer over the screen in its window.
  size?: string;
  // The height of the stage on a phone, as a class, for a part that needs more than the 240
  // pixels of every other figure there: a sheet or a drawer in its window, which stacks its
  // actions on a phone, or a panel with its trigger.
  phoneSize?: string;
  // The part, as it stands on the stage.
  children: ReactNode;
};

// The figure of a part page: the part on its guides, with a caption under it.
export const PartFigure = function PartFigure({
  caption,
  isTight = false,
  size = "h-[280px]",
  phoneSize = "max-phone:h-60",
  children,
}: PartFigureProps) {
  return (
    <figure className="col-start-2 flex flex-col items-center justify-center border-t border-l border-line max-tablet:border-l-0">
      <ComponentStage size={`${size} w-full ${phoneSize}`} isTight={isTight}>
        {children}
      </ComponentStage>
      <figcaption className="mb-10 label max-tablet:mb-9">{caption}</figcaption>
    </figure>
  );
};

type HighlightProps = { children: ReactNode };

// A few words of a lead, underlined with a dash in the highlight color. They never break
// across two lines, so the dash reads as one mark.
export const Highlight = function Highlight({ children }: HighlightProps) {
  return (
    <mark className="bg-transparent whitespace-nowrap text-ink underline decoration-highlight decoration-dashed decoration-1 underline-offset-3">
      {children}
    </mark>
  );
};
