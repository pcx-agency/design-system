import { IconSearch } from "@pcx.agency/design-system/components/icons";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@pcx.agency/design-system/components/input-group";
import { Label } from "@pcx.agency/design-system/components/label";
import { inputGroupMeasures } from "@pcx.agency/design-system/measures/input-group";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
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
      lead={
        <Fragment>
          <Highlight>One line</Highlight> around an input and what stands beside
          it inside that line: an icon, a few words or a button.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="An input with an icon at its start">
          <div className="grid w-90 max-w-full gap-2">
            <Label for="opening-input-group">{projectStory.search.label}</Label>
            <InputGroup>
              <InputGroupAddon>
                <IconSearch />
              </InputGroupAddon>
              <InputGroupInput
                id="opening-input-group"
                placeholder={projectStory.search.placeholder}
              />
            </InputGroup>
          </div>
        </PartFigure>
      }
    />
  );
};
