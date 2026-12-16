import { dialogMeasures as measures } from "@pcx.agency/design-system/measures/dialog";
import { Fragment } from "react";

import { DialogHeld } from "./dialog-held";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  {
    term: "Widths",
    detail: `${measures.widths.small} to ${measures.widths.large}px`,
  },
  { term: "Padding", detail: `${measures.padding}px` },
  { term: "Above actions", detail: `${measures.footerRoom}px` },
];

export const DialogOpening = function DialogOpening() {
  return (
    <Opening
      title="Dialog"
      lead={
        <Fragment>
          A surface that <Highlight>takes the page over</Highlight>, for a task
          that needs a person’s full attention. It stands on a flat scrim, has a
          name, and gives the focus back to its trigger when it closes.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The dialog, open" isTight>
          <DialogHeld kind="export" height="min-h-46 max-phone:min-h-58" />
        </PartFigure>
      }
    />
  );
};
