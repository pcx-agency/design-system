import { collapsibleMeasures as measures } from "@pcx.agency/design-system/measures/collapsible";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the collapsible already follows. The owner sets the rules.
export const CollapsibleRules = function CollapsibleRules() {
  const rules = [
    "The collapsible has no look of its own. The trigger and the words in the panel are drawn by the caller, so it takes the type and the colors of the page.",
    "Where the open state must be kept, the caller controls it: it holds `open` and reads `onOpenChange`.",
    `The panel clips what overflows it, so a field inside it needs ${measures.room} pixels of room for its focus outline to show.`,
    `The height of the panel moves between nothing and its own height in ${measures.motion} milliseconds. Nothing else moves. With reduced motion the panel only appears.`,
    "The trigger is any element through `render`, such as a Button. It is a real button: Tab reaches it, and Enter or Space opens and closes the panel.",
    "The trigger says whether its panel is open with `aria-expanded`, and names the panel with `aria-controls` while it is open.",
    "The state of the panel is never said by color alone: a chevron or a changed word says it to the eye.",
    "The words of a closed panel stay in the HTML, so a search engine reads them and the find bar of the browser opens the panel where it finds them. Setting `isWordsKept` to false turns this off for a panel that holds something heavy.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the collapsible already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
