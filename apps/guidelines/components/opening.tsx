import { Fragment } from "react";
import type { ReactNode } from "react";

import { ComponentStage } from "./component-stage";
import { Kicker } from "./kicker";
import { OpeningFacts } from "./opening-facts";
import type { OpeningFact } from "./opening-facts";

const classesForLead = "max-w-measure text-lead text-muted-ink";

// A title whose lines break only at its spaces, so "Multi-line" never splits at its hyphen.
const titleWords = function titleWords(title: string) {
  return title.split(" ").map((word, index) => (
    <Fragment key={`${index}-${word}`}>
      {index === 0 ? null : " "}
      {word.includes("-") ? (
        <span className="whitespace-nowrap">{word}</span>
      ) : (
        word
      )}
    </Fragment>
  ));
};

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
  // it, beside a figure as tall as both. The Brand core, Logo, Color and Layout pages open this
  // way. Otherwise the title takes the full row, and the lead and the figure share the row
  // under it.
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
    <section className="grid grid-cols-2 items-stretch max-tablet:block [&>figure]:border-t">
      {/* A long title takes the full row, so it stands as large as a short one does beside
          its figure. */}
      <div className="col-span-full px-frame-padding pt-22 pb-12 max-tablet:pt-16 max-tablet:pb-9">
        <Kicker />
        {/* The display style is sized by the width of this block, so the long title always
            fits. Its lines are balanced, so no word stands alone on the last one. */}
        <div className="@container">
          <h1 className="mt-7 -ml-[0.05em] text-display text-balance text-ink">
            {titleWords(title)}
          </h1>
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

type OpeningFigureProps = {
  // What the figure shows, in the label style, centered under it.
  caption?: string;
  // A flush figure has no padding or gap of its own, so what stands in it reaches the lines
  // around the cell.
  isFlush?: boolean;
  // The caption stands in a bar of its own under a line, as under a figure of a note.
  isBarred?: boolean;
  children: ReactNode;
};

// The second cell of an opening: the figure, centered in the cell, under the line of the
// column and the lines of the opening, with one caption under it. The line above it comes from
// Opening, where the title takes a row of its own, and from the stacked layout of a tablet.
export const OpeningFigure = function OpeningFigure({
  caption,
  isFlush = false,
  isBarred = false,
  children,
}: OpeningFigureProps) {
  const spacing = isFlush ? "" : "gap-6 px-frame-padding py-10 max-tablet:py-9";
  let captionSpacing = "";
  if (isBarred) {
    captionSpacing = "w-full border-t border-line px-frame-padding py-4";
  } else if (isFlush) {
    captionSpacing = "mb-10 px-frame-padding max-tablet:mb-9";
  }
  return (
    <figure
      className={`col-start-2 flex flex-col items-center justify-center overflow-hidden border-l border-line max-tablet:border-t max-tablet:border-l-0 ${spacing}`}>
      {children}
      {caption === undefined ? null : (
        <figcaption
          className={`text-center label text-balance ${captionSpacing}`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

type PartFigureProps = {
  // What the figure shows, in the label style under it.
  caption: string;
  // The guides touch the part, for a part shown enlarged.
  isTight?: boolean;
  // The part, as it stands on the stage.
  children: ReactNode;
};

// The stage of every figure: 280 pixels tall, or 240 on a phone, and taller where its part needs
// it, with room above and below the guides, so their points are never cut.
const stage = "min-h-70 w-full py-6 max-phone:min-h-60";

// The figure of a part page: the part on its guides, with a caption under it. A caption that
// takes two lines on a phone keeps the room of the frame on each side.
export const PartFigure = function PartFigure({
  caption,
  isTight = false,
  children,
}: PartFigureProps) {
  return (
    <OpeningFigure caption={caption} isFlush>
      <ComponentStage size={stage} isTight={isTight}>
        {children}
      </ComponentStage>
    </OpeningFigure>
  );
};

type HighlightProps = { children: ReactNode };

// A few words of a lead, with the underline of emphasis: thin dashes in the highlight color,
// drawn by the package. They never break across two lines, so the dashes read as one mark.
export const Highlight = function Highlight({ children }: HighlightProps) {
  return (
    <mark className="bg-transparent whitespace-nowrap text-ink underline-dash">
      {children}
    </mark>
  );
};
