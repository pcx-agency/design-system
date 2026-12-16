import { itemMeasures as measures } from "@pcx.agency/design-system/measures/item";
import { Fragment } from "react";

import { ItemProjects } from "./item-projects";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const { parts, row, media, lines } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "None" },
  { term: "Row", detail: `${row.height}px` },
  { term: "Media", detail: `${media.height}px` },
  { term: "Title", detail: `${lines.title}px` },
];

// The figure holds the projects of the team, each a row that is a link: a tile in a brand
// color, the name close over what it is and who leads it, and a chevron at the end. It is
// narrow on a phone, so it leaves the due day to the States section.
export const ItemOpening = function ItemOpening() {
  return (
    <Opening
      title="Item"
      lead={
        <Fragment>
          <Highlight>One row of a list</Highlight>: an icon, a tile, an avatar
          or a picture at the start, a name over a second line, and a value,
          actions or a control at the end.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The projects of the team, each row a link">
          <ItemProjects
            href="#states"
            hasDueAtEnd={false}
            className="w-md max-w-full"
          />
        </PartFigure>
      }
    />
  );
};
