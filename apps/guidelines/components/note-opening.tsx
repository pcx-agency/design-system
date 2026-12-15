import type { ReactNode } from "react";

import { Opening, OpeningFigure } from "./opening";
import type { OpeningFact } from "./opening-facts";

type NoteOpeningProps = {
  title: string;
  lead: ReactNode;
  facts: readonly OpeningFact[];
  // What stands in the figure. It fills the cell: a stage on guides, or rows between lines.
  figure: ReactNode;
  // What the figure shows, in the label style, in a bar under it.
  caption: string;
};

// The opening of a note page: the title over a lead, and a figure of the note's own in the
// second column. The figure fills the cell edge to edge, between the lines of its borders, with
// a caption in a bar under it.
export const NoteOpening = function NoteOpening({
  title,
  lead,
  facts,
  figure,
  caption,
}: NoteOpeningProps) {
  return (
    <Opening
      title={title}
      lead={lead}
      facts={facts}
      figure={
        <OpeningFigure caption={caption} isFlush isBarred>
          <div className="flex w-full grow flex-col">{figure}</div>
        </OpeningFigure>
      }
    />
  );
};

type FigureRowsProps = { rows: readonly string[] };

// Rows of a figure, each on a point, stretched to fill the cell, with a line between them.
export const FigureRows = function FigureRows({ rows }: FigureRowsProps) {
  return (
    <ol className="flex grow flex-col divide-y divide-line">
      {rows.map((row) => (
        <li
          key={row}
          className="flex grow items-center gap-4 px-frame-padding py-4 text-sub-heading text-ink">
          <i className="point flex-none text-frame-ink" aria-hidden="true" />
          {row}
        </li>
      ))}
    </ol>
  );
};
