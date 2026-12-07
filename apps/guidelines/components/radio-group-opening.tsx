import {
  RadioGroup,
  RadioGroupItem,
} from "@pcx-agency/design-system/components/radio-group";
import { radioGroupMeasures as measures } from "@pcx-agency/design-system/measures/radio-group";

import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { radioGroupColors, radioGroupStates } from "./radio-group-data";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(radioGroupColors.length) },
  { term: "Circle", detail: `${measures.circle} pixels` },
  { term: "States", detail: inWords(radioGroupStates.length) },
  { term: "Touch", detail: `${measures.touch} pixels` },
];

export const RadioGroupOpening = function RadioGroupOpening() {
  return (
    <Opening
      title="Radio group"
      lead="One choice out of a few. The group lays its circles in a column, or in a row, and gives them its color. A circle has no label of its own."
      facts={facts}
      figure={
        <PartFigure caption="The circles on their guides, enlarged" isTight>
          <span className="grid h-24 w-48 place-items-center">
            <RadioGroup
              orientation="horizontal"
              defaultValue={projectStory.access.choices[1].value}
              aria-label={projectStory.access.label}
              className="scale-300 flex-nowrap">
              <RadioGroupItem
                value={projectStory.access.choices[0].value}
                aria-label={projectStory.access.choices[0].label}
              />
              <RadioGroupItem
                value={projectStory.access.choices[1].value}
                aria-label={projectStory.access.choices[1].label}
              />
            </RadioGroup>
          </span>
        </PartFigure>
      }
    />
  );
};
