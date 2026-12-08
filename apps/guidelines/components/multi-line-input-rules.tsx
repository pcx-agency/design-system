import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the multi-line input already follows. The owner sets the rules.
const rules = [
  "A multi-line input takes the look of the input: its line, its corner, its letters and its statuses are the input's.",
  "A multi-line input has no set height. It starts at a few lines, and grows with its text where the browser can.",
  "The multi-line input has one size, as every field does. A project that needs another size builds it in the project, on top of this part.",
  "A person can drag it taller, and never wider.",
  "Its first line starts at the height where the first line of an input does.",
  "An error is set with aria-invalid. A warning and a success are set with data-status on a wrapper around it.",
  "Every multi-line input has a name: a label that points to it with for, or an aria-label.",
  "On a touch screen the letters are never under 16 pixels.",
  "The focus outline is the strong line, in the focus color, and it stands outside the line of the multi-line input.",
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
