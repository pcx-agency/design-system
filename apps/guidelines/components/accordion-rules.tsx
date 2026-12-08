import { accordionMeasures as measures } from "@pcx-agency/design-system/measures/accordion";

import { headingOrdinal } from "./accordion-data";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the accordion already follows. The owner sets the rules.
export const AccordionRules = function AccordionRules() {
  const { trigger, icon, bottomRoom, motion, touch } = measures;
  const rules = [
    "The items are divided by the dashed hairline, with no line above the first item or below the last.",
    `A trigger is the full width and at least ${trigger.height} pixels tall, with ${trigger.padding} pixels above and below its words, in the sub-heading style. A press has more than the ${touch} pixels of a touch target.`,
    `The chevron at the end is ${icon} pixels. It points down, and up while its answer is open. It turns at once, because only the height of the answer moves.`,
    "No fill appears under the pointer. The chevron takes the ink, and an open item keeps it.",
    `The answer is the body style in the muted ink, with ${bottomRoom} pixels under it. Its height moves in ${motion} milliseconds, and it only appears with reduced motion.`,
    `The trigger sits inside a real heading, of the ${headingOrdinal} level unless the caller sets another, so the outline of the page keeps its order.`,
    "The words of a closed answer stay in the HTML, so a search engine reads them and the find bar of the browser opens the item where it finds them. One prop turns this off for an answer that holds something heavy.",
    "One item is open at a time, and multiple lets many be open. An open item can always be closed.",
    "Tab moves from one trigger to the next, and Enter or Space opens and closes an item. Base UI gives the triggers no arrow keys, as the pattern for an accordion advises.",
    "A trigger says whether its answer is open with aria-expanded. The answer is a region named by its trigger. A disabled item is half as strong and takes no pointer.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules that the accordion already follows on every page."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
