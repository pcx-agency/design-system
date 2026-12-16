import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the label, in words.
const rules = [
  "Inside a Field, the Field draws its own label, and outside one a control takes this label.",
  "A label is small, semi-bold text in the ink, and it can’t be selected, so a press never starts a selection.",
  "Inside something disabled, the label is half as strong and takes no press.",
  "A label always names a control: its `for` holds the ID of the control, so a press on the label reaches the control and a screen reader reads the two together.",
  "The words of a label are the name of what is asked, such as Project name, never an instruction.",
];

export const RulesForLabel = function RulesForLabel() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
