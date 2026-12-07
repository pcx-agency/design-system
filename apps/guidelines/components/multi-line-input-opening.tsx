import { MultiLineInput } from "@pcx-agency/design-system/components/multi-line-input";

import {
  multiLineInputSizes,
  multiLineInputStatuses,
} from "./multi-line-input-data";
import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Sizes", detail: inWords(multiLineInputSizes.length) },
  { term: "Statuses", detail: inWords(multiLineInputStatuses.length) },
  { term: "Look", detail: "The input's" },
  { term: "Height", detail: "Grows" },
];

export const MultiLineInputOpening = function MultiLineInputOpening() {
  return (
    <Opening
      title="Multi-line input"
      lead="A field for more than one line of text. It has the look of the input, starts at a few lines and grows with what a person writes."
      facts={facts}
      figure={
        <PartFigure caption="The multi-line input on its guides">
          <div className="w-64 max-phone:w-52">
            <MultiLineInput
              aria-label={projectStory.brief.label}
              placeholder={projectStory.brief.placeholder}
            />
          </div>
        </PartFigure>
      }
    />
  );
};
