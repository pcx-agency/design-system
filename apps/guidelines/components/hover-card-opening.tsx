import { measuresForHoverCard as measures } from "@pcx.agency/design-system/measures/hover-card";
import { Fragment } from "react";

import { PictureForHoverCard } from "./hover-card-held";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Width", detail: `${measures.width}px` },
  { term: "Delay", detail: `${measures.delay}ms` },
  { term: "Motion", detail: `${measures.motion}ms` },
];

export const OpeningForHoverCard = function OpeningForHoverCard() {
  return (
    <Opening
      title="Hover card"
      lead={
        <Fragment>
          A preview of <Highlight>where a link leads</Highlight>, in a panel
          that opens beside it. It opens for a pointer at rest and for the
          keyboard, never for a touch.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The hover card, open">
          <PictureForHoverCard />
        </PartFigure>
      }
    />
  );
};
