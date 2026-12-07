import { radioGroupMeasures as measures } from "@pcx-agency/design-system/measures/radio-group";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the radio group already follows. The owner sets the rules.
const rules = [
  `A circle is ${measures.circle} pixels across. Chosen, it holds a dot of ${measures.dot} pixels in the ink of its fill.`,
  `A group lays its circles in a column with ${measures.gap} pixels between them, and in a row when it is horizontal.`,
  `The line is the ink of its color, off and chosen, so the circle is found on any ground. Off, the ground under the pointer takes that ink at ${measures.wash} percent.`,
  "The group sets the color, and its circles read it.",
  "An error is set with aria-invalid on the group. Every circle then takes the error color whole, chosen or not: its line, its fill and its dot. A mark and words say it too.",
  "A group needs a name: an aria-label, or a field around it. Each circle takes a label that takes its ID.",
  "A circle with a label beside it is a choice of the Field part, which centers the circle on the first line of the label. A row is never built by hand.",
  `On a touch screen, a circle takes a press within ${measures.touch} pixels each way.`,
];

export const RadioGroupRules = function RadioGroupRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the radio group already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
