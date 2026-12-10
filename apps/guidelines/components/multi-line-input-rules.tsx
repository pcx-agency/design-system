import { multiLineInputMeasures } from "@pcx-agency/design-system/measures/multi-line-input";
import { typography } from "@pcx-agency/design-system/typography";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The letters of the field, which a phone reads to decide whether to zoom the page.
const body = typography.styles.find((style) => style.key === "body");

// Only rules the multi-line input already follows. The owner sets the rules.
const rules = [
  "A multi-line input takes the look of the Input: its line, its corner, its letters and its statuses are the Input's.",
  "The multi-line input has one size, as every field does. A caller that needs another size builds it on top of this part.",
  `A multi-line input has no set height. It starts at ${multiLineInputMeasures.startingHeight} pixels, a few lines, and grows with its text where the browser can.`,
  "A person can drag it taller, and never wider.",
  "Its first line starts at the height where the first line of the Input does.",
  "An error is set with `aria-invalid`. A warning and a success are set with `data-status` on a wrapper around it.",
  "Its focus is the outline of the Button. It stands outside the line of the multi-line input.",
  "A disabled multi-line input is half as strong and takes no press.",
  "Every multi-line input has a name: a label whose `for` holds its ID, or an `aria-label`.",
  `On a touch screen the letters are never under ${body?.size} pixels, so a phone doesn't zoom the page.`,
];

export const MultiLineInputRules = function MultiLineInputRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the multi-line input already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
