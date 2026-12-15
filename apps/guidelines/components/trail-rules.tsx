import { measuresForTrail as measures } from "@pcx.agency/design-system/measures/trail";
import { typography } from "@pcx.agency/design-system/typography";

import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the trail, in words.
export const RulesForTrail = function RulesForTrail() {
  const semiBold = typography.weights.find(
    (weight) => weight.key === "semi-bold",
  );
  const rules = [
    "The trail is a navigation named Trail, unless the caller names it, with an ordered list and a list item for each step. The caller names each of two trails on one page.",
    "A link is set in the small style in the muted ink, and takes the ink under the pointer. Its focus is the outline of the Button.",
    `The separator is a slash in the muted ink, with ${measures.gap.across} pixels at each side. It is hidden from screen readers, because it says nothing the words don't say already.`,
    `The ellipsis is three dots in a box of ${measures.step} pixels, with an unseen name. The caller decides which steps it stands for, and the first step and the current page stay.`,
    "A step above the current page is a real link. The current page is not a link, because a link to the page itself would lead nowhere. It is the ink at the semi-bold weight, " +
      `${semiBold?.value}, and it is marked with \`aria-current\` set to page.`,
    `A link changes color in ${measures.motion} milliseconds. With reduced motion it only changes.`,
    "The steps are plain links, so Tab moves through them in order and Enter follows the one in focus. The current page and the separators take no focus.",
    `On a touch screen a link takes a press within ${measures.touch} pixels each way.`,
    `A trail that is longer than its room wraps onto a second line, with ${measures.gap.down} pixels between the lines, and ${measures.rowTouch} pixels on a touch screen, so the press boxes of two lines meet and never overlap.`,
    "It never scrolls the page sideways, because its steps wrap onto a new line instead.",
    "A trail stands over a page that is two levels deep or more, under the bar. A page at the top of a website needs none.",
  ];

  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
