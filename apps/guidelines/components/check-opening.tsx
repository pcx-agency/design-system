import { Check } from "@pcx.agency/design-system/components/check";
import { measuresForCheck as measures } from "@pcx.agency/design-system/measures/check";
import { Fragment } from "react";

import { statesForCheck } from "./check-data";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { partColors } from "./part-colors";
import { projectStory } from "./project-story";

const facts = [
  { term: "Parts", detail: "One" },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(partColors.length) },
  { term: "Box", detail: `${measures.box}px` },
  { term: "States", detail: inWords(statesForCheck.length) },
];

export const OpeningForCheck = function OpeningForCheck() {
  return (
    <Opening
      title="Check box"
      lead={
        <Fragment>
          A box that is <Highlight>on or off</Highlight>. It has no label of its
          own: a label or a field names it. A box that stands over other boxes
          can also be indeterminate.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The box, enlarged" isTight>
          <span className="grid size-24 place-items-center">
            <Check
              className="scale-300"
              defaultChecked
              aria-label={projectStory.updates.all}
            />
          </span>
        </PartFigure>
      }
    />
  );
};
