import { paginationMeasures as measures } from "@pcx.agency/design-system/measures/pagination";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { Run } from "./pagination-run";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "None" },
  { term: "Link", detail: `Button, ${measures.link}px` },
  { term: "Gap", detail: `${measures.gap}px` },
  { term: "Motion", detail: `${measures.motion}ms` },
];

export const PaginationOpening = function PaginationOpening() {
  return (
    <Opening
      title="Pagination"
      lead={
        <Fragment>
          A row of links to the <Highlight>pages of a long list</Highlight>. A
          page number looks like a quiet button, and the page a person is on is
          filled in Electric Blue.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="Page two of three">
          <Run
            page={2}
            total={3}
            label="Project pages"
            className="justify-center"
          />
        </PartFigure>
      }
    />
  );
};
