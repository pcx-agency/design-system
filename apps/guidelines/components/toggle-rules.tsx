import { toggleMeasures as measures } from "@pcx-agency/design-system/measures/toggle";

import { buttonSizes } from "./button-data";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

const heights = buttonSizes.map((size) => size.height);

// Only rules the toggle already follows. The owner sets the rules.
const rules = [
  `A toggle has the heights of a button: ${heights.slice(0, -1).join(", ")} and ${heights.at(-1)} pixels.`,
  "Not pressed, the letters of the outline look take the ink of the color, as in the outline button. Those of the ghost look stay quiet and take that ink under the pointer.",
  `Under the pointer, a toggle that is not pressed stands on a wash of ${measures.wash} percent of the ink of its color.`,
  `The line of the outline look is the ink of the color at ${measures.strength} percent, as in the outline button.`,
  "Pressed, a toggle is its fill with the letters of that fill, in both looks.",
  "The line around a pressed toggle is the ring, as around a filled button.",
  "The default color is the ink of the theme. A pressed toggle is then a field of ink with letters in the ground.",
  "A toggle with only an icon needs an aria-label.",
  "The focus outline is the strong line, in the focus color.",
  `On a touch screen, a toggle takes a press within ${measures.touch} pixels each way, whatever its height.`,
];

export const ToggleRules = function ToggleRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the toggle already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
