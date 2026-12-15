import { toggleMeasures as measures } from "@pcx.agency/design-system/measures/toggle";

import { buttonSizes } from "./button-data";
import { RuleList } from "./rule-list";
import { Section } from "./section";

const heights = buttonSizes.map((size) => size.height);

// The rules of the toggle, in words.
const rules = [
  `A toggle has the heights of the Button: ${heights.slice(0, -1).join(", ")} and ${heights.at(-1)} pixels.`,
  "Not pressed, the letters of the outline look take the ink of the color, as in the outline look of the Button. Those of the ghost look stay quiet and take that ink under the pointer.",
  `Under the pointer, a toggle that is not pressed stands on a wash of ${measures.wash} percent of the ink of its color.`,
  `The line of the outline look is the ink of the color at ${measures.strength} percent, as in the outline look of the Button.`,
  "The default color is the ink of the theme. A pressed toggle is then a field of ink with letters in the ground.",
  "Pressed, a toggle is its fill with the letters of that fill, in both looks.",
  "The line around a pressed toggle is the ring, as around a filled Button, so the fill holds its shape on any ground.",
  "A disabled toggle is half as strong and takes no press.",
  "Its focus is the outline of the Button, so every control that takes a press shows the same focus.",
  "Enter or Space turns it on and off.",
  "A toggle with only an icon needs an `aria-label`, because nothing else names it.",
  `On a touch screen it takes a press within ${measures.touch} pixels each way. So does the small toggle.`,
];

export const ToggleRules = function ToggleRules() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
