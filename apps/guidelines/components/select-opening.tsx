"use client";

import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@pcx-agency/design-system/components/select";
import { selectMeasures as measures } from "@pcx-agency/design-system/measures/select";

import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { TypeChoices } from "./select-choices";
import { selectSizes, typeItems, typeValue } from "./select-data";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Sizes", detail: inWords(selectSizes.length) },
  { term: "Row", detail: `${measures.row.height}px` },
  { term: "Motion", detail: `${measures.motion}ms` },
];

export const SelectOpening = function SelectOpening() {
  return (
    <Opening
      title="Select"
      lead="A field that picks one value, or many, from a list. It looks like an input, and its panel is the panel of the menu."
      facts={facts}
      figure={
        <PartFigure caption="The select on its guides">
          <div className="w-64 max-w-full">
            <Select items={typeItems} defaultValue={typeValue}>
              <SelectTrigger size="large" aria-label={projectStory.type.label}>
                <SelectValue placeholder={projectStory.type.placeholder} />
              </SelectTrigger>
              <SelectContent>
                <TypeChoices />
              </SelectContent>
            </Select>
          </div>
        </PartFigure>
      }
    />
  );
};
