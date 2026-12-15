import { alertDialogMeasures as measures } from "@pcx.agency/design-system/measures/alert-dialog";

import { AlertDialogHeld } from "./alert-dialog-held";
import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Width", detail: `${measures.width}px` },
  { term: "Padding", detail: `${measures.padding}px` },
  { term: "Above actions", detail: `${measures.footerRoom}px` },
];

export const AlertDialogOpening = function AlertDialogOpening() {
  return (
    <Opening
      title="Alert dialog"
      lead="A dialog for a choice a person must make. It has no close button, a press outside never closes it, and its first focus is the safe way out."
      facts={facts}
      figure={
        <PartFigure caption="The alert dialog, held with no scrim" isTight>
          <AlertDialogHeld height="h-46 max-phone:h-[210px]" />
        </PartFigure>
      }
    />
  );
};
