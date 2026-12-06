import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the Color and Typography pages already follow. The owner sets the rules.
const rules = [
  "A page title is set in a display style, in the display weight.",
  "Section titles and the names of things are bold. Running text is medium.",
  "Labels are small, set in capitals, with open letter spacing.",
  "Codes and token names are set in the mono family.",
  "Numbers are set in tabular figures, so they line up in a column.",
  "A large number is set a little open, so its figures never touch.",
  "Every fixed size and line height is an even number of pixels.",
];

export const TypeRules = function TypeRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the pages of these guidelines already follow."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
