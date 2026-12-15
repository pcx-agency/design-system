import { measuresForTrail as measures } from "@pcx.agency/design-system/measures/trail";

import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { stepsForTrail } from "./trail-data";
import { ShownSteps } from "./trail-shown-steps";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "None" },
  { term: "Step", detail: `${measures.step}px` },
  { term: "Gap", detail: `${measures.gap.across}px` },
  { term: "Motion", detail: `${measures.motion}ms` },
];

export const OpeningForTrail = function OpeningForTrail() {
  return (
    <Opening
      title="Trail"
      lead="The pages above the current one, as a row of links. It is plain markup: a named navigation, an ordered list and real links, with the current page marked."
      facts={facts}
      figure={
        <PartFigure caption="The trail on its guides">
          <ShownSteps steps={stepsForTrail.slice(1)} label="Where you are" />
        </PartFigure>
      }
    />
  );
};
