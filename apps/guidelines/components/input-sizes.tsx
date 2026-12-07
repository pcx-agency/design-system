import { Input } from "@pcx-agency/design-system/components/input";

import { inputSizes } from "./input-data";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { Section } from "./section";
import { SizeRows } from "./size-rows";

// The input at each size, one row for each, at a width that grows with its size. The heights
// are the heights of the button, read from the measures of the part.
export const InputSizes = function InputSizes() {
  return (
    <Section
      id="sizes"
      title="Sizes"
      text={`${inWords(inputSizes.length)} sizes, the same as the button. Each height is a multiple of the unit of space.`}>
      <SizeRows sizes={inputSizes}>
        {(size) => (
          <Input
            size={size.key}
            aria-label={`${projectStory.name.label}, ${size.name.toLowerCase()}`}
            placeholder={projectStory.name.placeholder}
          />
        )}
      </SizeRows>
    </Section>
  );
};
