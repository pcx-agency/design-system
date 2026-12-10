import { toggleMeasures } from "@pcx-agency/design-system/measures/toggle";
import { toggleGroupMeasures as measures } from "@pcx-agency/design-system/measures/toggle-group";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";
import { insidePill } from "./toggle-group-data";

// Only rules the toggle group already follows. The owner sets the rules.
const rules = [
  `A row of items is ${measures.height} pixels high, the height of a button. In the pill look an item is ${insidePill} pixels shorter than its group.`,
  "The corner of a pill group is half the height of a row, in a row and in a column. A column is then a rounded rectangle around its first and last item, never a circle.",
  "In the outline look the items are joined. A hairline stands between them, never before the first or after the last.",
  `The line of a group and the hairlines between its items are the ink of the color at ${toggleMeasures.strength} percent, as in the Toggle.`,
  "In the outline look an item that is off takes the ink of the color for its letters, as the outline button does. In the pill look its letters stay quiet until the pointer reaches them.",
  "The group sets the look and the color of all its items.",
  "One item at a time by default, and any number with multiple.",
  "The focus outline stays inside the group, so no neighbor and no line hides it.",
  "On a touch screen, the target of an item grows up and down only, so it never covers its neighbor.",
];

export const ToggleGroupRules = function ToggleGroupRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the toggle group already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
