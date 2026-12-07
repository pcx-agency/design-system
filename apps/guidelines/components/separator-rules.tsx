import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";
import { segmentSpan, hairlineWeight } from "./separator-data";

// Only rules the separator already follows. The owner sets the rules.
const rules = [
  `A hairline is ${hairlineWeight === 1 ? "one pixel" : `${hairlineWeight} pixels`} thick, from the line token.`,
  "The line takes the role line. The strong look and the dash take the role strong-line. The dash reads lighter, because half of it is air.",
  `A dash is ${segmentSpan} pixels long. It is drawn as a repeating background, never as a dashed border, so it is the same in every browser.`,
  "A separator has no margin of its own. The parent sets the space around it.",
  "A separator stands between the items of a list, never above the first or below the last.",
  "A vertical separator takes the height of the row it stands in.",
  "No gradient, no glow and no shadow, in any state.",
];

export const SeparatorRules = function SeparatorRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the separator already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
