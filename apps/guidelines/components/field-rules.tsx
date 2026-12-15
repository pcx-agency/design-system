import { measuresForField } from "@pcx.agency/design-system/measures/field";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the field already follows. The owner sets the rules.
const rules = [
  "The field ties the label, the description and the message to the control. The caller never wires them by hand.",
  "Choices that belong together stand in a `fieldset`, whose `legend` names the group. A Radio group is the `fieldset` itself.",
  `A stacked field keeps ${measuresForField.gaps.stacked} pixels between its parts. A \`fieldset\` keeps ${measuresForField.gaps.fieldset} pixels between its fields and ${measuresForField.gaps.choice} between choices in a column. Choices in a row keep ${measuresForField.gaps.choiceRow} pixels across and wrap.`,
  "A Check box or a circle of a Radio group stands on the first line of its label, at its start. A Switch in a row of settings stands at its end.",
  "A status is set with `status` and `message` on the field, never with classes on the control.",
  "An error makes the field invalid. A warning and a success describe the control.",
  `A status is never said by color alone: the message always draws its mark, ${measuresForField.mark} pixels, ${measuresForField.gaps.mark} pixels before the words.`,
  "With no status, the checks of the browser show in the look of an error, inside a `Form`.",
  "A disabled field is half as strong and takes no press. Its label, its description and its control dim together.",
  "Every control of a form has a label: the field or a choice draws it, and a label or an `aria-label` names a control outside them. A hidden label is still there for a screen reader.",
];

export const RulesForField = function RulesForField() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the field already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
