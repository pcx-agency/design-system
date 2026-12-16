import { Input } from "@pcx.agency/design-system/components/input";
import { Label } from "@pcx.agency/design-system/components/label";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { projectStory } from "./project-story";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Element", detail: "label" },
  { term: "Type", detail: "Small, semi-bold" },
  { term: "Color", detail: "The ink" },
  { term: "Disabled", detail: "Half as strong" },
  { term: "Names", detail: "One control" },
];

export const OpeningForLabel = function OpeningForLabel() {
  return (
    <Opening
      title="Label"
      lead={
        <Fragment>
          <Highlight>The name of a control</Highlight>, in small semi-bold text.
          A press on it reaches the control, and a screen reader reads the two
          together.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="A label over its field">
          <div className="grid w-64 gap-2 max-phone:w-52">
            <Label for="label-opening">{projectStory.name.label}</Label>
            <Input id="label-opening" defaultValue={projectStory.name.value} />
          </div>
        </PartFigure>
      }
    />
  );
};
