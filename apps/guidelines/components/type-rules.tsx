import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the type of these guidelines already follows. The owner sets the rules.
const rules = [
  "A page title is set in a display style, in the display weight.",
  "Section titles and names set as headings are bold. In a part, the name of a row and a link are semi-bold. Running text is medium.",
  "The label style is small, set in capitals, with open letter spacing. The Label of a field is another thing: small and semi-bold, with no capitals.",
  "Codes and token names are set in the mono family.",
  "Numbers are set in tabular figures, so they line up in a column.",
  "A large number is set a little open, so its figures never touch.",
  "Every fixed size and line height is an even number of pixels.",
  "A few words stand out in a Marker, never in italics. A Marker takes one brand color.",
  "In display type a Marker is tight, on one line. A full stop or a comma after it stays on its line.",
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
