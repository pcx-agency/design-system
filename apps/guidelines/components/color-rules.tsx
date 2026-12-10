import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the components of the design system already follow in their colors, as the pages
// of the parts state them. The owner sets the rules.
const rules = [
  "A component takes its colors from the roles, never from a raw shade.",
  "Letters on a fill reach AA in both themes.",
  "A component has no gradient, no glow and no shadow, in any state.",
  "A status is never said by color alone: a mark and words say it too.",
  "A warning takes Innovation Yellow. In the light theme Innovation Yellow is its amber on a beige field, and in the dark theme it is yellow itself.",
];

export const ColorRules = function ColorRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the components of the design system already follow."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
