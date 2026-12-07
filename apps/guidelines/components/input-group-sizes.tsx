import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@pcx-agency/design-system/components/input-group";
import { Search } from "lucide-react";

import { inputGroupSizes } from "./input-group-data";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { Section } from "./section";
import { SizeRows } from "./size-rows";

// The group at each size, one row for each. The heights are the heights of the button.
export const InputGroupSizes = function InputGroupSizes() {
  return (
    <Section
      id="sizes"
      title="Sizes"
      text={`${inWords(inputGroupSizes.length)} sizes, the same as the button. A larger group is a longer one.`}>
      <SizeRows sizes={inputGroupSizes}>
        {(size) => (
          <InputGroup size={size.key}>
            <InputGroupAddon>
              <Search aria-hidden="true" />
            </InputGroupAddon>
            <InputGroupInput
              aria-label={`${projectStory.search.label}, ${size.name.toLowerCase()}`}
              placeholder={projectStory.search.placeholder}
            />
          </InputGroup>
        )}
      </SizeRows>
    </Section>
  );
};
