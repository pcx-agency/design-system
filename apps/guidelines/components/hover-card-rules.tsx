import { measuresForHoverCard as measures } from "@pcx-agency/design-system/measures/hover-card";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the hover card already follows, with the numbers read from its measures. The owner
// sets the rules.
const rules = [
  "A hover card is a preview only. What it shows also stands at the address of its link, because a touch screen never opens it and a screen reader does not reach it.",
  `The card is the panel of the Menu: a hairline in the strong line, the ground at ${measures.wash} percent with a blur of ${measures.blur} pixels, and no shadow.`,
  `It is ${measures.width} pixels wide, with ${measures.padding} pixels of padding. Its words wrap inside it, and it never grows taller than the room left.`,
  `It sits ${measures.offset} pixels from its link and ${measures.windowRoom} pixels inside the window. With no room on its side, it opens on the other one.`,
  "The link is in the ink at the semi-bold weight, with a dashed line under it that turns solid under the pointer and while the card is open.",
  `The card fades and moves ${measures.move} pixels from its link in ${measures.motion} milliseconds. With reduced motion it only appears.`,
  `The pointer must rest ${measures.delay} milliseconds on the link before the card opens, and the card stays ${measures.closing} milliseconds after the pointer leaves. A pointer can move onto the card without closing it.`,
  "The trigger is a real link with an `href`. The focus stays on it, and nothing in the card takes the keyboard, so the card holds no link or button that a person must reach.",
  `The keyboard focus on the link opens the card after the same ${measures.delay} milliseconds, and Escape closes it. A touch only follows the link.`,
  "A closed hover card is not in the page. Nothing of it is drawn, read or reached.",
];

export const RulesForHoverCard = function RulesForHoverCard() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the hover card already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
