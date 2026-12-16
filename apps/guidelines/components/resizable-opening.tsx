import { resizableMeasures as measures } from "@pcx.agency/design-system/measures/resizable";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { ResizableFigure } from "./resizable-figure";

const { parts, grip, target } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Package", detail: "Resizable Panels" },
  { term: "Line", detail: "Hairline" },
  { term: "Grip", detail: `${grip.thickness} by ${grip.length}px` },
  { term: "Touch", detail: `${target.coarse}px` },
];

export const ResizableOpening = function ResizableOpening() {
  return (
    <Opening
      title="Resizable"
      lead={
        <Fragment>
          Panels a person makes <Highlight>wider or narrower</Highlight> by
          dragging the line between them. The line stays a quiet hairline, and
          the grip in its middle turns Electric Blue when it is touched.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="Two panels, ready to drag">
          <ResizableFigure />
        </PartFigure>
      }
    />
  );
};
