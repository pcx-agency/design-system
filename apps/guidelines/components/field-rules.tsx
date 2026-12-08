import { measuresForField } from "@pcx-agency/design-system/measures/field";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the field already follows. The owner sets the rules.
const rules = [
  "Every control of a form stands in a field, or a choice, with a label. A hidden label is still there for a screen reader.",
  "The field ties the label, the description and the message to the control. A caller never wires them by hand.",
  "A status is set with status and message on the field, never with classes on the control.",
  `A status never leans on color alone: the message always draws its mark, ${measuresForField.mark} pixels, ${measuresForField.gaps.mark} pixels before the words.`,
  "An error makes the field invalid. A warning and a success describe the control.",
  "With no status, the checks of the browser show in the look of an error, inside a Form.",
  `A stacked field keeps ${measuresForField.gaps.stacked} pixels between its parts. A fieldset keeps ${measuresForField.gaps.fieldset} pixels between its fields and ${measuresForField.gaps.choice} between choices in a column. Choices in a row keep ${measuresForField.gaps.choiceRow} pixels across and wrap.`,
  "A check box or a radio stands on the first line of its label, at its start. A switch in a row of settings stands at its end.",
  "Choices that belong together stand in a fieldset, whose legend names the group. A group of radios is the fieldset itself.",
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
