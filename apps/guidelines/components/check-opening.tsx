import { Check } from "@pcx-agency/design-system/components/check";
import { measuresForCheck as measures } from "@pcx-agency/design-system/measures/check";

import { colorsForCheck, statesForCheck } from "./check-data";
import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(colorsForCheck.length) },
  { term: "Box", detail: `${measures.box} pixels` },
  { term: "States", detail: inWords(statesForCheck.length) },
  { term: "Touch", detail: `${measures.touch} pixels` },
];

export const OpeningForCheck = function OpeningForCheck() {
  return (
    <Opening
      title="Check box"
      lead="A box that is on or off. It has no label of its own: a label or a field names it. A box that stands over other boxes can also be indeterminate."
      facts={facts}
      figure={
        <PartFigure caption="The box on its guides, enlarged" isTight>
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
