import { logoMeasures } from "@pcx.agency/design-system/logo";

import { bar } from "./logo";
import { inBars } from "./logo-words";
import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the pages of these guidelines already follow. The team proposed them on
// 2026-12-10, from the construction of the mark and from what the owner said of it: one
// version, flat, with no gradient and no glow. The owner sets the rules.
const rules = [
  "The logo is one mark, and it has no other version. It is used from its file, and never drawn again.",
  "The mark stands on every ground of the brand, in one flat color: the ink of that ground. It has no gradient, no glow and no shadow.",
  `The mark keeps ${inWords(logoMeasures.clearSpace).toLowerCase()} bar of clear space on every side. A bar is the thickness of its bracket, a sixth of its height.`,
  `On a screen the mark is at least ${logoMeasures.smallest} pixels high. The icon of a tab is the one exception.`,
  "The mark stands level, with its point up, in its own proportion. It is never stretched, turned, outlined or taken apart.",
  "On a page the mark stands at the start of the top bar and of the foot, on the edge the content starts on.",
  `In a line with other things, such as the links of a bar, the mark keeps ${inWords(logoMeasures.lineMargin).toLowerCase()} bar of margin under it. The middle of the line then runs through the gap of the mark.`,
  `The icon is the whole mark, light, on a square of Deep Tech Purple. The mark keeps ${inBars(logoMeasures.iconRoom * bar).toLowerCase()} of room at each side of it.`,
];

export const LogoRules = function LogoRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the logo already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
