import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the label already follows. The owner sets the rules.
const rules = [
  "A label always names a control with for, which holds the ID of the control.",
  "A label is small, semi-bold text in the ink, and it can't be selected.",
  "Inside something that is disabled, the label dims to half opacity with it and takes no press.",
  "Inside a Field, the field draws its own label, and outside one, use the Label.",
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
