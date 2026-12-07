import { NativeSelect } from "@pcx-agency/design-system/components/native-select";

import { NativeTypeChoices } from "./native-select-choices";
import { nativeSelectSizes, typeValue } from "./native-select-data";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { Section } from "./section";
import { SizeRows } from "./size-rows";

// The native select at each size, one row for each, at a width that grows with its size.
export const NativeSelectSizes = function NativeSelectSizes() {
  return (
    <Section
      id="sizes"
      title="Sizes"
      text={`${inWords(nativeSelectSizes.length)} sizes, the same as the button and the input. Each height is a multiple of the unit of space.`}>
      <SizeRows sizes={nativeSelectSizes}>
        {(size) => (
          <NativeSelect
            size={size.key}
            defaultValue={typeValue}
            aria-label={`${projectStory.type.label}, ${size.name.toLowerCase()}`}>
            <NativeTypeChoices />
          </NativeSelect>
        )}
      </SizeRows>
    </Section>
  );
};
