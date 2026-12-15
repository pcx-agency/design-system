import { paginationMeasures as measures } from "@pcx.agency/design-system/measures/pagination";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the pagination, so a size is never typed twice. Only
// rules the pagination already follows. The owner sets the rules.
export const PaginationRules = function PaginationRules() {
  const rules = [
    "The pagination is a navigation named Pagination, unless the caller names it, with a list and a real link for each page. The caller names each of two paginations on one page.",
    `A page number is ${measures.link} pixels square, in the ghost look of the Button in the ink, with tabular figures so the numbers keep one width. The links stand ${measures.gap} pixels apart, and wrap onto a second line rather than scroll the page.`,
    `Previous and next are the ghost look in the ink, with a chevron and a word. Below the phone width the word hides, the link is ${measures.link} pixels square, and its \`aria-label\` names it.`,
    `The ellipsis is three dots in a box of ${measures.link} pixels, with an unseen name. The caller decides which pages show and where the ellipsis stands.`,
    "The current page is the filled look in Electric Blue, and it is marked with `aria-current` set to page.",
    "A link without an address is disabled. A disabled link is half as strong and takes no press, and it takes no focus either. The first page has no previous, and the last has no next.",
    `A link changes color in ${measures.motion} milliseconds.`,
    "The links are plain links, so Tab moves through them in order and Enter follows the one in focus. There are no arrow keys to learn.",
    "A disabled link stays a link for a screen reader, which says its name and that it is unavailable, also where the word is hidden.",
    `On a touch screen a link takes a press within ${measures.touch} pixels each way.`,
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the pagination already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
