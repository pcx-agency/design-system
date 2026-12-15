import { measuresForField } from "@pcx.agency/design-system/measures/field";

import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the field, in words.
const rules = [
  "The field ties the label, the description and the message to the control. The caller never wires them by hand.",
  "Choices that belong together stand in a `fieldset`, whose `legend` names the group. A Radio group is the `fieldset` itself.",
  `A stacked field keeps ${measuresForField.gaps.stacked} pixels between its parts. A \`fieldset\` keeps ${measuresForField.gaps.fieldset} pixels between its fields and ${measuresForField.gaps.choice} between choices in a column. Choices in a row keep ${measuresForField.gaps.choiceRow} pixels across and wrap.`,
  "A Check box or a circle of a Radio group stands on the first line of its label, at its start. A Switch in a row of settings stands at its end.",
  "The line under the control of a Field is its description.",
  "The description is one full sentence that fits on one line of its field. A field that may stay empty says “Optional” in its description, and the others say nothing.",
  "A status is set with `status` and `message` on the field, never with classes on the control, so the field marks an error as invalid and ties the message to the control.",
  "An error makes the field invalid. A warning and a success describe the control.",
  "An error shows after the first send, never while a person types, and says in words what to do. Once it shows, it goes the moment the field is right.",
  "A send with errors puts an Alert above the form that counts them, and moves the focus to the first field that needs a fix.",
  "A warning tells a person something worth knowing, and never stops the send.",
  `A status is never said by color alone: the message always draws its mark, ${measuresForField.mark} pixels, ${measuresForField.gaps.mark} pixels before the words.`,
  "With no status, the checks of the browser show in the look of an error, inside a `Form`.",
  "A disabled field is half as strong and takes no press. Its label, its description and its control dim together.",
  "Every control of a form has a label: the field or a choice draws it, and a label or an `aria-label` names a control outside them. A hidden label is still there for a screen reader.",
  "The label stands above its control and always shows. A placeholder shows the shape of an answer, and never stands in for the label.",
  "The fields follow the order a person thinks in: what the form is about first, then the details, then how to reach the person.",
  "The actions end the form at its end edge: a second action in the ink first, and the main one last, in the color of the action.",
  "A form is a real `form`, so Enter sends it.",
];

export const RulesForField = function RulesForField() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
