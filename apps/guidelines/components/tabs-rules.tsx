import { tabsMeasures as measures } from "@pcx-agency/design-system/measures/tabs";
import { typography } from "@pcx-agency/design-system/typography";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the tabs, so a size is never typed twice. Only rules
// the tabs already follow. The owner sets the rules.
export const TabsRules = function TabsRules() {
  const semiBold = typography.weights.find(
    (weight) => weight.key === "semi-bold",
  );
  const rules = [
    `Choose the look by what the tabs carry. The pill look is for a few short tabs that switch the view of one thing, as the overview, the files and the team of a project do, with tabs of ${measures.pill.tab} pixels in a list of ${measures.pill.height}, as in the Toggle group. The line look carries the sections of a page and a list longer than its room. Where a rule below names a size or a mark, it is the one of the line look.`,
    `A tab is ${measures.tab.height} pixels tall, with ${measures.tab.padding} pixels of room at each side of its words and ${measures.tab.gap} pixels between an icon and the words. It doesn't grow on a touch screen, but it takes a press within ${measures.touch} pixels, except in a column, where the boxes of stacked tabs would overlap.`,
    `A tab is set in the small style at the semi-bold weight, ${semiBold?.value}, as a button is. It is quiet in the muted ink, and takes the ink when it is current or under the pointer, with no fill in any state.`,
    `The current tab stands on a line of ${measures.indicator} pixels in Electric Blue with round ends, drawn by Base UI's indicator. It slides to the next tab in ${measures.motion} milliseconds, and with reduced motion it only jumps.`,
    "The list stands on a hairline in the quiet line. Upright, the tabs stand in a column, and the line and the hairline stand at their end.",
    "A list that is longer than its room scrolls sideways inside itself, and the page around it never does.",
    "The arrow keys move the focus: left and right for a row, up and down for a column. Home and End go to the first and the last tab, and the focus wraps from the last to the first. Enter and Space choose the tab, and Tab leaves the list for the panel.",
    "A disabled tab is half as strong and takes no press. The arrow keys still stop on it, and Enter and Space do nothing there.",
    "The focus outline of a tab stands inside it, because the scrolling list would clip an outline outside it.",
    "The words of a panel that is not current stay in the HTML, hidden, so a search engine reads them. A panel can leave the page when its isWordsKept prop is false, as in the Accordion and the Collapsible.",
    "A tab changes a panel on the same page. A move to another page is a link, never a tab. A list needs its own aria-label where a page holds more than one set of tabs, and a tab with only an icon needs one too.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the tabs already follow."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
