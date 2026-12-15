"use client";

import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@pcx.agency/design-system/components/select";

import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";
import { TypeChoices } from "./select-choices";
import { selectMany, typeItems } from "./select-data";

// A select of many values: the trigger names every chosen row, and the panel stays open while a
// person chooses. The select is live, so a press chooses or clears a row.
export const SelectMany = function SelectMany() {
  return (
    <Section
      id="many"
      title="Many"
      text="A select picks one value, or many from the same list. The panel marks each chosen row.">
      <ul className="dash-between">
        <Row
          width="field-large"
          name={selectMany.name}
          description={selectMany.description}
          code={selectMany.code}>
          <Select
            multiple
            items={typeItems}
            defaultValue={[...selectMany.start]}>
            <SelectTrigger aria-label={projectStory.type.label}>
              <SelectValue placeholder={projectStory.type.placeholder} />
            </SelectTrigger>
            <SelectContent>
              <TypeChoices />
            </SelectContent>
          </Select>
        </Row>
      </ul>
    </Section>
  );
};
