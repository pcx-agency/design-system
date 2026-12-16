import { Field } from "@pcx.agency/design-system/components/field";
import { Input } from "@pcx.agency/design-system/components/input";
import { Fragment } from "react";

import {
  anatomyPartsForField,
  layoutsForField,
  statusesForField,
  controlsInField,
} from "./field-data";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";

const { name } = projectStory;

// The statuses, without the row of a field with only a description.
const statusCount = statusesForField.filter(
  (row) => row.key !== "description",
).length;

const facts = [
  { term: "Parts", detail: inWords(anatomyPartsForField.length) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Layouts", detail: inWords(layoutsForField.length) },
  { term: "Statuses", detail: inWords(statusCount) },
  { term: "Controls", detail: inWords(controlsInField.length) },
];

export const OpeningForField = function OpeningForField() {
  return (
    <Opening
      title="Field"
      lead={
        <Fragment>
          The frame around <Highlight>every control of a form</Highlight>: its
          label, its description and its message. The field ties the three to
          the control, so a screen reader reads them together.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="A label, a control and a description">
          <div className="w-72 max-phone:w-56">
            <Field label={name.label} description={name.description}>
              <Input name="opening-name" placeholder={name.placeholder} />
            </Field>
          </div>
        </PartFigure>
      }
    />
  );
};
