import { measuresForTrail as measures } from "@pcx.agency/design-system/measures/trail";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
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
      lead={
        <Fragment>
          <Highlight>The pages above</Highlight> the current one, as a row of
          links. A person sees where the page stands, and one press leads back
          up.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="Steps to the team page">
          <ShownSteps steps={stepsForTrail.slice(1)} label="Where you are" />
        </PartFigure>
      }
    />
  );
};
