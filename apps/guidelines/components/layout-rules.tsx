import { layout } from "@pcx-agency/design-system/layout";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the pages of these guidelines already follow. The owner sets the rules.
const rules = [
  `Every step of space is a multiple of ${inWords(layout.unit).toLowerCase()} pixels.`,
  `A page stands in one frame, at most ${layout.frame.width} pixels wide.`,
  "Blocks meet at a hairline, with no gap between them.",
  "A divider stands between the items of a list, never above the first or below the last.",
  "Small text keeps room between itself and the lines and dots around it.",
  "Every line is a hairline. Only a point and the focus outline are stronger.",
  "A corner inside another takes the radius of the outer one, less the room between the two.",
];

export const LayoutRules = function LayoutRules() {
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
