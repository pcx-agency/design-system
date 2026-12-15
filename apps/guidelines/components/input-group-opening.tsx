import { IconSearch } from "@pcx.agency/design-system/components/icons";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@pcx.agency/design-system/components/input-group";
import { inputGroupMeasures } from "@pcx.agency/design-system/measures/input-group";

import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";

const facts = [
  { term: "Parts", detail: inWords(inputGroupMeasures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Places", detail: inWords(inputGroupMeasures.places) },
  { term: "Height", detail: `${inputGroupMeasures.height}px` },
  { term: "Statuses", detail: "Three" },
];

export const InputGroupOpening = function InputGroupOpening() {
  return (
    <Opening
      title="Input group"
      lead="One line around an input and what stands beside it inside that line: an icon, a few words or a button."
      facts={facts}
      figure={
        <PartFigure caption="The input group on its guides">
          <InputGroup className="w-[360px] max-w-full">
            <InputGroupAddon>
              <IconSearch />
            </InputGroupAddon>
            <InputGroupInput
              aria-label={projectStory.search.label}
              placeholder={projectStory.search.placeholder}
            />
          </InputGroup>
        </PartFigure>
      }
    />
  );
};
