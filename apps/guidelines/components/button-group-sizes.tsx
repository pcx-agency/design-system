import { Button } from "@pcx-agency/design-system/components/button";
import { ButtonGroup } from "@pcx-agency/design-system/components/button-group";

import { buttonGroupSizes } from "./button-group-data";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import { SizeRows } from "./size-rows";

// The group at each size, one row for each. The group takes no size of its own: the buttons
// inside it do, and they are the heights of the button.
export const ButtonGroupSizes = function ButtonGroupSizes() {
  return (
    <Section
      id="sizes"
      title="Sizes"
      text={`${inWords(buttonGroupSizes.length)} sizes, the same as the button. The size is set on each button.`}>
      <SizeRows sizes={buttonGroupSizes}>
        {(size) => (
          <ButtonGroup
            aria-label={`Project actions, ${size.name.toLowerCase()}`}>
            <Button variant="outline" size={size.key}>
              Preview
            </Button>
            <Button variant="outline" size={size.key}>
              Share
            </Button>
          </ButtonGroup>
        )}
      </SizeRows>
    </Section>
  );
};
