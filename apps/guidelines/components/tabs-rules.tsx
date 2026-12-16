import { tabsMeasures as measures } from "@pcx.agency/design-system/measures/tabs";
import { typography } from "@pcx.agency/design-system/typography";

import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the tabs, in words.
export const TabsRules = function TabsRules() {
  const semiBold = typography.weights.find(
    (weight) => weight.key === "semi-bold",
  );
  const rules = [
    "The pill look is for a few short tabs that switch the view of one thing, as the overview, the files and the team of a project do. The line look carries the sections of a page and a list longer than its room.",
    "A tab changes a panel on the same page. A move to another page is a link, never a tab.",
    `In the pill look a tab is ${measures.pill.tab} pixels tall in a list of ${measures.pill.height}, as in the Toggle group.`,
    `In the line look a tab is ${measures.tab.height} pixels tall, with ${measures.tab.padding} pixels of room at each side of its words and ${measures.tab.gap} pixels between an icon and the words.`,
    `A tab is set in the small style at the semi-bold weight, ${semiBold?.value}, as the words of the Button are. It is quiet in the muted ink and takes the ink under the pointer, with no fill behind it.`,
    "The list of the line look stands on a hairline in the quiet line. Vertical tabs stand in a column, and the line and the hairline stand at their end.",
    `In the line look the current tab takes the ink and stands on a line of ${measures.indicator} pixels in Electric Blue with round ends. In the pill look it is a pill filled with Electric Blue, with light letters. Either mark slides to the next tab in ${measures.motion} milliseconds, and with reduced motion it only jumps.`,
    "A disabled tab is half as strong and takes no press. The arrow keys still stop on it, and Enter or Space does nothing there.",
    "The left and right arrow keys move the focus in a row, and the up and down arrow keys in a column. Home and End go to the first and the last tab, and the focus wraps from the last to the first.",
    "Enter or Space chooses the tab, and Tab leaves the list for the panel.",
    "The focus outline stands inside the tab in the line look, and in the room around the pill in the pill look, because the scrolling list would clip an outline further out.",
    "A list needs its own `aria-label` where a page holds more than one set of tabs, and a tab with only an icon needs one too.",
    `A tab doesn’t grow on a touch screen. It takes a press within ${measures.touch} pixels each way, except in a column, where it keeps its own height, so the boxes of stacked tabs never overlap.`,
    "A list that is longer than its room scrolls sideways inside itself, and the page around it never does.",
    "The words of a panel that is not current stay in the HTML, hidden, so a search engine reads them. Setting `isWordsKept` to false turns this off, as in the Accordion and the Collapsible.",
  ];

  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
