import { buttonMeasures } from "@pcx-agency/design-system/measures/button";

import { buttonSizes } from "./button-data";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

const heights = buttonSizes.map((size) => size.height);

// Only rules the button already follows. The owner sets the rules.
const rules = [
  "Every component starts from ShadCN, then moves onto the tokens.",
  "A component takes its colors from the roles, never from a raw shade.",
  "Letters on a fill reach AA in both themes.",
  "Light letters stand on a brand color wherever they reach AA. Electric Blue and Digital Pink take their 600 shade for it.",
  `The heights of a button are multiples of the unit of space: ${heights.slice(0, -1).join(", ")} and ${heights.at(-1)} pixels.`,
  "No gradient, no glow and no shadow, in any state.",
  "The focus outline is the strong line, in the focus color. On a field that stays dark or light, it takes the blue of that theme.",
  "Beside an icon, the padding of a button is one unit of space smaller.",
  `On a touch screen, a button takes a press within ${buttonMeasures.touch} pixels each way, whatever its height.`,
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
