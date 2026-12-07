import { Input } from "@pcx-agency/design-system/components/input";

import {
  inputSizes,
  inputStates,
  inputStatuses,
  inputTypes,
} from "./input-data";
import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Sizes", detail: inWords(inputSizes.length) },
  { term: "Statuses", detail: inWords(inputStatuses.length) },
  { term: "States", detail: inWords(inputStates.length) },
  { term: "Types", detail: inWords(inputTypes.length) },
];

export const InputOpening = function InputOpening() {
  return (
    <Opening
      title="Input"
      lead="A field for one line of text. It stands at the height of a button, and its line says whether it is at rest, in focus or in trouble."
      facts={facts}
      figure={
        <PartFigure caption="The input on its guides">
          <div className="w-64 max-phone:w-52">
            <Input
              size="large"
              aria-label={projectStory.name.label}
              placeholder={projectStory.name.placeholder}
            />
          </div>
        </PartFigure>
      }
    />
  );
};
