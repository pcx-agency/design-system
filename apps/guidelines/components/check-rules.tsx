import { measuresForCheck as measures } from "@pcx-agency/design-system/measures/check";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the check box already follows. The owner sets the rules.
const rules = [
  `A box is ${measures.box} pixels square, with half the corner of a control.`,
  `The line is the ink of its color, off and on, so the box is found on any ground. Off, the ground under the pointer takes that ink at ${measures.wash} percent.`,
  "On or indeterminate, the box is its fill, with the check or the dash in the ink of the fill.",
  `The check is ${measures.mark} pixels at a stroke of ${measures.stroke}. The dash is ${measures.dash.width} pixels wide and ${measures.dash.height} high.`,
  "In an error the whole box takes the error color, on or off: its line, its fill and its check. It is never half in its own color. A mark and words say it too.",
  "The box has no label of its own: a label that takes its ID names it, or a field does.",
  "A box with a label beside it is a choice of the Field part, which centers the box on the first line of the label. A row is never built by hand.",
  `On a touch screen, a box takes a press within ${measures.touch} pixels each way.`,
];

export const RulesForCheck = function RulesForCheck() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the check box already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
