import { IconSearch } from "@pcx.agency/design-system/components/icons";
import { Fragment } from "react";

import { sizeOnGrid, iconographyFacts } from "./iconography-data";
import { Highlight, Opening, OpeningFigure } from "./opening";
import { StagePoints } from "./stage-points";

// The lines of the grid of 24 by 24 that every Lucide icon is drawn on, one at each cell.
const linesOnGrid = Array.from({ length: 26 }, (_, index) => index).filter(
  (index) => index <= 24,
);

// The long title takes a row of its own, as on the Typography and Devices pages. The figure is
// one icon of the package, large, on the grid of 24 by 24 it is drawn on, inside the guides, as
// the Logo page shows the mark on its construction. Its line grows with it, as on the grid.
export const IconographyOpening = function IconographyOpening() {
  return (
    <Opening
      title="Iconography"
      lead={
        <Fragment>
          The design system takes the icons inside its parts from{" "}
          <Highlight>Lucide</Highlight>, and the large icons of a page and the
          few that move from Iconly Pro. This page fixes their size, their line,
          their color and their motion.
        </Fragment>
      }
      facts={iconographyFacts}
      figure={
        <OpeningFigure caption="The grid of every icon">
          <div
            className={`guides relative ${sizeOnGrid}`}
            role="img"
            aria-label="The search icon, drawn on the grid of 24 by 24 of every icon.">
            <svg
              viewBox="0 0 24 24"
              className="absolute inset-0 size-full stroke-(--role-line)"
              aria-hidden="true">
              {linesOnGrid.map((line) => (
                <Fragment key={line}>
                  <line
                    x1={line}
                    y1={0}
                    x2={line}
                    y2={24}
                    vectorEffect="non-scaling-stroke"
                  />
                  <line
                    x1={0}
                    y1={line}
                    x2={24}
                    y2={line}
                    vectorEffect="non-scaling-stroke"
                  />
                </Fragment>
              ))}
            </svg>
            <IconSearch className="relative size-full text-ink" />
            <StagePoints />
          </div>
        </OpeningFigure>
      }
    />
  );
};
