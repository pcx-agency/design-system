import { Input } from "@pcx.agency/design-system/components/input";
import { Label } from "@pcx.agency/design-system/components/label";
import { Fragment } from "react";

import { inputMeasures, inputStatuses, inputTypes } from "./input-data";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";

const facts = [
  { term: "Parts", detail: "One" },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Height", detail: `${inputMeasures.height}px` },
  { term: "Statuses", detail: inWords(inputStatuses.length) },
  { term: "Types", detail: inWords(inputTypes.length) },
];

export const InputOpening = function InputOpening() {
  return (
    <Opening
      title="Input"
      lead={
        <Fragment>
          A field for <Highlight>one line of text</Highlight>. It stands at the
          height of a button, and its line says whether it is at rest, in focus
          or in trouble.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="A label, and the input under it">
          <div className="grid w-64 gap-2 max-phone:w-52">
            <Label for="opening-input">{projectStory.name.label}</Label>
            <Input
              id="opening-input"
              placeholder={projectStory.name.placeholder}
            />
          </div>
        </PartFigure>
      }
    />
  );
};
