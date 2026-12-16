"use client";

import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@pcx.agency/design-system/components/select";
import { selectMeasures as measures } from "@pcx.agency/design-system/measures/select";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { TypeChoices } from "./select-choices";
import { typeItems, typeValue } from "./select-data";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Height", detail: `${measures.height}px` },
  { term: "Row", detail: `${measures.row.height}px` },
  { term: "Motion", detail: `${measures.motion}ms` },
];

export const SelectOpening = function SelectOpening() {
  return (
    <Opening
      title="Select"
      lead={
        <Fragment>
          A field that picks <Highlight>one value, or many</Highlight>, from a
          list. It has the look of the Input, and its panel is the panel of the
          Menu.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="A project type, chosen">
          <div className="w-64 max-w-full">
            <Select items={typeItems} defaultValue={typeValue}>
              <SelectTrigger aria-label={projectStory.type.label}>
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
