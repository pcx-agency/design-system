import { buttonMeasures } from "@pcx-agency/design-system/measures/button";

import { buttonSizes } from "./button-data";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

const heights = buttonSizes.map((size) => size.height);

// Only rules the button already follows. The owner sets the rules.
const rules = [
  "The button starts from the button of ShadCN, then moves onto the tokens.",
  `The heights of a button are multiples of the unit of space: ${heights.slice(0, -1).join(", ")} and ${heights.at(-1)} pixels.`,
  "Beside an icon, the padding of a button is one unit of space smaller.",
  "The button takes its colors from the roles, never from a raw shade.",
  "The letters of a filled button reach AA on its fill and under the pointer, in both themes.",
  "A filled button in a brand color has light letters wherever they reach AA. Electric Blue and Digital Pink take their 600 shade for it.",
  "It has no gradient, no glow and no shadow, in any state.",
  "A disabled button is half as strong and takes no press.",
  "Its focus outline is the strong line, in the focus color. On a field that stays dark or light, it takes the blue of that theme.",
  "A button with only an icon needs an `aria-label`.",
  `On a touch screen it takes a press within ${buttonMeasures.touch} pixels each way. So does the small button.`,
];

export const ButtonRules = function ButtonRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the button already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
