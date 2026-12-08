import { hintMeasures as measures } from "@pcx-agency/design-system/measures/hint";

import { HintHeld } from "./hint-held";
import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Height", detail: `${measures.height}px` },
  { term: "Delay", detail: `${measures.delay}ms` },
  { term: "Motion", detail: `${measures.motion}ms` },
];

export const HintOpening = function HintOpening() {
  return (
    <Opening
      title="Hint"
      lead="A few words for a pointer or a keyboard, in a flat field of the ink. A hint names what a button does, and it never carries what a person must know."
      facts={facts}
      figure={
        <PartFigure caption="The hint, held open on its guides">
          <HintHeld />
        </PartFigure>
      }
    />
  );
};
