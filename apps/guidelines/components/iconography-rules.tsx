import { iconographyRuleNumbers as numbers } from "./iconography-data";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the components of the design system already follow in their icons, in words. The
// numbers come from the measures of the package. The owner sets the rules.
const { size, line, gaps } = numbers;

const rules = [
  "Every still icon is a Lucide icon, and every motion icon an Iconly icon of its Light style. No icon is drawn by hand, and none comes from another set.",
  `A still icon is ${numbers.sizes}, set by a class such as \`${numbers.className}\` on the icon or on the part around it.`,
  `An icon of ${numbers.tight} stands only in a tight place inside a part, such as the chevrons of a heading that sorts, and never beside words on its own.`,
  `The line is ${line.tight} pixels at ${size.tight}, ${size.small} and ${size.medium}, and ${line.large} pixels at ${size.large}. It never scales with the icon.`,
  "An icon takes the color of the words beside it, through `currentColor`.",
  `The gap between an icon and its words is ${gaps.small} pixels in a small button, ${gaps.default} in a default button, a field and a row of a menu, and ${gaps.large} in a large button.`,
  "An icon with no words beside it gives its part a name for a screen reader, such as `aria-label` on its button.",
  "An icon is never filled, two-toned, stretched, drawn at another weight or three-dimensional, and it has no shadow and no gradient.",
];

export const IconographyRules = function IconographyRules() {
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
