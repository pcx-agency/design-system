import { separatorMeasures as measures } from "@pcx.agency/design-system/measures/separator";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the separator already follows. The owner sets the rules.
const rules = [
  "A separator stands between the items of a list, never above the first or below the last.",
  `A hairline is ${measures.line === 1 ? "one pixel" : `${measures.line} pixels`} thick, from the line token.`,
  "The line takes the role `line`. The strong look and the dash take the role `strong-line`. The dash reads lighter, because half of it is air.",
  `A dash is ${inWords(measures.dash / 2).toLowerCase()} pixels, with as much air after it. It is a repeating background and never a dashed border, so every browser draws it alike.`,
  "A vertical separator takes the height of the row it stands in.",
  "It has no gradient, no glow and no shadow, in any state.",
  "A separator has no margin of its own. The parent sets the space around it.",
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
