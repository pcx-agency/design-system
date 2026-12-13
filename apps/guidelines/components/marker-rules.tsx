import { markerMeasures as measures } from "@pcx-agency/design-system/measures/marker";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the marker already follows. The owner sets the rules.
const rules = [
  "A marker is a few words on a wash of one color, inside a dashed line of that color.",
  `The line is ${inWords(measures.line).toLowerCase()} pixel of the ink of the color, and the wash is its fill at ${measures.wash} percent. Deep Tech Purple washes with its ink, because a wash of its fill reads grey. Slate takes the muted ink and the well.`,
  "The colors are the four brand colors and Slate. A marker says nothing by its color alone: the words must say all.",
  "Its room is in em, a share of the size of the type, so a marker grows with the words it marks.",
  "In running text a marker follows the words over the line breaks. In display type it is tight and keeps to one line. A square holds one letter.",
  "A full stop, a comma or another mark of punctuation straight after a marker stays beside it and never starts a line of its own.",
  "The letters are the ink of the theme and reach AA on the wash of every color, in both themes.",
  "It has no gradient, no glow and no shadow.",
  "A marker is a `mark`, so a screen reader can tell the marked words apart.",
];

export const MarkerRules = function MarkerRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the marker already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
