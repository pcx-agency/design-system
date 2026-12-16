import { measuresForCard as measures } from "@pcx.agency/design-system/measures/card";
import { Fragment } from "react";

import { ProjectForCard } from "./card-project";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "None" },
  { term: "Room", detail: `${measures.padding}px` },
  { term: "Gap", detail: `${measures.gap}px` },
  { term: "Columns", detail: "Two or four" },
];

// The figure holds the card of the project, live and whole: its title with its state at the
// end, the words under the title, how far the pages have come, and the team with the action.
export const OpeningForCard = function OpeningForCard() {
  return (
    <Opening
      title="Card"
      lead={
        <Fragment>
          A quiet block for <Highlight>one thing</Highlight> and what belongs to
          it: a hairline, room inside and no fill. A whole card can be pressed
          through one real link in its title.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="A project card">
          <ProjectForCard />
        </PartFigure>
      }
    />
  );
};
