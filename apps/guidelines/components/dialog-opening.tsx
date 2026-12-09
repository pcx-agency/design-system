import { dialogMeasures as measures } from "@pcx-agency/design-system/measures/dialog";

import { DialogHeld } from "./dialog-held";
import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  {
    term: "Widths",
    detail: `${measures.widths.small}, ${measures.widths.default} or ${measures.widths.large}px`,
  },
  { term: "Padding", detail: `${measures.padding}px` },
  { term: "Above actions", detail: `${measures.footerRoom}px` },
];

export const DialogOpening = function DialogOpening() {
  return (
    <Opening
      title="Dialog"
      lead="A surface that takes the page over, for a task that needs a person's full attention. It stands on a flat scrim, has a name, and gives the focus back to its trigger when it closes."
      facts={facts}
      figure={
        <PartFigure caption="The dialog, held open with no scrim" isTight>
          <DialogHeld kind="export" height="h-46 max-phone:h-[210px]" />
        </PartFigure>
      }
    />
  );
};
