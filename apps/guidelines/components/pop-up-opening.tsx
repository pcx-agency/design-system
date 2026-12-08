import { popUpMeasures as measures } from "@pcx-agency/design-system/measures/pop-up";

import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { PopUpHeld } from "./pop-up-held";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Width", detail: `${measures.width}px` },
  { term: "Padding", detail: `${measures.padding}px` },
  { term: "Motion", detail: `${measures.motion}ms` },
];

export const PopUpOpening = function PopUpOpening() {
  return (
    <Opening
      title="Pop-up"
      lead="A panel that opens beside any element, with a title, some words, or a small form. The page stays alive behind it, and a press outside or Escape closes it."
      facts={facts}
      figure={
        <PartFigure
          caption="The pop-up, held open on its guides"
          size="h-[300px]"
          phoneSize="max-phone:h-[272px]">
          <PopUpHeld />
        </PartFigure>
      }
    />
  );
};
