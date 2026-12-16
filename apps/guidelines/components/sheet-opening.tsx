import { sheetMeasures as measures } from "@pcx.agency/design-system/measures/sheet";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { SheetHeld } from "./sheet-held";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Width", detail: `${measures.width.most}px` },
  { term: "Padding", detail: `${measures.padding}px` },
  { term: "Motion", detail: `${measures.motion}ms` },
];

export const SheetOpening = function SheetOpening() {
  return (
    <Opening
      title="Sheet"
      lead={
        <Fragment>
          A dialog that stands at <Highlight>an edge of the window</Highlight>,
          for a task beside the page: details, a short form, or the menu of a
          website on a phone. It takes the page over, and gives the focus back
          to its trigger when it closes.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The sheet, open in a window" isTight>
          <SheetHeld box="h-72 w-lg max-phone:h-92" headingLevel={2} />
        </PartFigure>
      }
    />
  );
};
