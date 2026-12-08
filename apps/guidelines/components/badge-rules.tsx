import { badgeMeasures as measures } from "@pcx-agency/design-system/measures/badge";

import { badgeSizes } from "./badge-data";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

const heights = badgeSizes.map((size) => size.height);

// Only rules the badge already follows. The owner sets the rules.
const rules = [
  `The heights of a badge are multiples of the unit of space: ${heights.slice(0, -1).join(", ")} and ${heights.at(-1)} pixels.`,
  "The type is the label style, in capitals on one line, and the corners are the pill.",
  `A point is a dot of ${measures.dot} pixels before the text. On its side, the padding is half a unit of space smaller.`,
  "An outline has a line and no field. A soft badge has a field and no line. A solid badge has the ring around its fill.",
  `In the outline look, every color has a line of its ink at ${measures.strength} percent, letters in its ink and a dot in its ink.`,
  "Letters on a field reach AA in both themes, in the soft look and in the solid one.",
  "A badge is a span until render makes it more. As a link or a button, it answers the pointer, it shows the focus outline, and it takes the focus of the keyboard.",
  `On a touch screen, a badge that is a link or a button takes a press within ${measures.touch} pixels each way, whatever its height.`,
  "No gradient, no glow and no shadow, in any state.",
];

export const BadgeRules = function BadgeRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the badge already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
