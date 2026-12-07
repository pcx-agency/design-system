"use client";

import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@pcx-agency/design-system/components/select";

import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { Section } from "./section";
import { TypeChoices } from "./select-choices";
import { selectSizes, typeItems, typeValue } from "./select-data";
import { SizeRows } from "./size-rows";

// The select at each size, one row for each, at a width that grows with its size.
export const SelectSizes = function SelectSizes() {
  return (
    <Section
      id="sizes"
      title="Sizes"
      text={`${inWords(selectSizes.length)} sizes, the same as the button and the input. Each height is a multiple of the unit of space.`}>
      <SizeRows sizes={selectSizes}>
        {(size) => (
          <Select items={typeItems} defaultValue={typeValue}>
            <SelectTrigger
              size={size.key}
              aria-label={`${projectStory.type.label}, ${size.name.toLowerCase()}`}>
              <SelectValue placeholder={projectStory.type.placeholder} />
            </SelectTrigger>
            <SelectContent>
              <TypeChoices />
            </SelectContent>
          </Select>
        )}
      </SizeRows>
    </Section>
  );
};
