import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the label already follows. The owner sets the rules.
const rules = [
  "Inside a Field, the Field draws its own label, and outside one a control takes this label.",
  "A label is small, semi-bold text in the ink, and it can't be selected.",
  "Inside something disabled, the label is half as strong and takes no press.",
  "A label always names a control: its `for` holds the ID of the control.",
  "The words of a label are the name of what is asked, such as Project name, never an instruction.",
];

export const RulesForLabel = function RulesForLabel() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the label already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
