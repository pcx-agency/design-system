"use client";

import {
  ComboBox,
  ComboBoxInput,
} from "@pcx.agency/design-system/components/combo-box";
import { Field } from "@pcx.agency/design-system/components/field";
import { comboBoxMeasures as measures } from "@pcx.agency/design-system/measures/combo-box";

import { ProjectPanel } from "./combo-box-choices";
import { projectItems, projectWords } from "./combo-box-data";
import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Height", detail: `${measures.height}px` },
  { term: "Chip", detail: `${measures.chip.height}px` },
  { term: "Motion", detail: `${measures.motion}ms` },
];

// The figure is the combo box itself, live, in its field: type a few letters of a project, or
// open the list with the chevron.
export const ComboBoxOpening = function ComboBoxOpening() {
  return (
    <Opening
      title="Combo box"
      lead="A field a person types in to find one choice in a list, or several. Its panel is the panel of the menu."
      facts={facts}
      figure={
        <PartFigure caption="The combo box on its guides">
          <div className="w-64 max-w-full">
            <Field label={projectWords.label}>
              <ComboBox items={projectItems}>
                <ComboBoxInput
                  placeholder={projectWords.placeholder}
                  hasClearButton
                  clearLabel="Clear the project"
                />
                <ProjectPanel />
              </ComboBox>
            </Field>
          </div>
        </PartFigure>
      }
    />
  );
};
