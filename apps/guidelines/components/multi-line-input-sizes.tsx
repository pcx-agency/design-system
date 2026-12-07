import { MultiLineInput } from "@pcx-agency/design-system/components/multi-line-input";

import { multiLineInputSizes } from "./multi-line-input-data";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { Section } from "./section";
import { SizeRows } from "./size-rows";

// The multi-line input at each size, one row for each, at a width that grows with its size. It has no
// set height: the number is the least height it starts at, and the room above its first line
// is the input's.
const sizes = multiLineInputSizes.map((size) => ({
  ...size,
  height: size.startsAt,
  description: `The least height. The first line starts where the ${size.name.toLowerCase()} input does.`,
}));

export const MultiLineInputSizes = function MultiLineInputSizes() {
  return (
    <Section
      id="sizes"
      title="Sizes"
      text={`${inWords(multiLineInputSizes.length)} sizes, the same as the input. A size sets the letters and the room around them. The height it starts at is the least it takes.`}>
      <SizeRows sizes={sizes} isTall>
        {(size) => (
          <MultiLineInput
            size={size.key}
            aria-label={`${projectStory.brief.label}, ${size.name.toLowerCase()}`}
            placeholder={projectStory.brief.placeholder}
          />
        )}
      </SizeRows>
    </Section>
  );
};
