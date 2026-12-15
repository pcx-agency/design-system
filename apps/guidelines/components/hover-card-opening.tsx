import { measuresForHoverCard as measures } from "@pcx.agency/design-system/measures/hover-card";

import { PictureForHoverCard } from "./hover-card-held";
import { Opening, PartFigure } from "./opening";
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
      lead="A preview of where a link leads, in a panel that opens beside it. It opens for a pointer at rest and for the keyboard, never for a touch."
      facts={facts}
      figure={
        <PartFigure
          caption="The hover card, held open on its guides"
          size="h-[320px]"
          phoneSize="max-phone:h-[288px]">
          <PictureForHoverCard />
        </PartFigure>
      }
    />
  );
};
