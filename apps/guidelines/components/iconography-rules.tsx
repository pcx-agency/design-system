import { iconographyRuleNumbers as numbers } from "./iconography-data";
import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the icons, in words. The numbers come from the measures of the package.
const { size, line, gaps } = numbers;

const rules = [
  "Every icon inside a part is a Lucide icon. The large icons of a page and every motion icon come from Iconly Pro, in its Light style. No icon is drawn by hand, and none comes from another set.",
  `An icon inside a part is ${numbers.sizes}, set by a class such as \`${numbers.className}\` on the icon or on the part around it.`,
  `An icon of ${numbers.tight} stands only in a tight place inside a part, such as the chevrons of a heading that sorts, and never beside words on its own.`,
  `The line is ${line.tight} pixels at ${size.tight}, ${size.small} and ${size.medium}, and ${line.large} pixels at ${size.large}. It never scales with the icon.`,
  "An icon takes the color of the words beside it, through `currentColor`, so it changes with them under the pointer, in an error and in both themes.",
  `The gap between an icon and its words is ${gaps.small} pixels in a small button, ${gaps.default} in a default button, ${numbers.gapInField} in a field, ${numbers.gapInMenu} in a row of a menu, and ${gaps.large} in a large button.`,
  "An icon with no words beside it gives its part a name for a screen reader, such as `aria-label` on its button.",
  "An icon is never filled, two-toned, stretched, drawn at another weight or three-dimensional, and it has no shadow and no gradient.",
];

export const IconographyRules = function IconographyRules() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
