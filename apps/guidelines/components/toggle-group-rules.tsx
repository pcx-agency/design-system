import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";
import { insidePill, toggleGroupSizes } from "./toggle-group-data";

const heights = toggleGroupSizes.map((size) => size.height);

// Only rules the toggle group already follows. The owner sets the rules.
const rules = [
  `The heights of a group are the heights of a button: ${heights.slice(0, -1).join(", ")} and ${heights.at(-1)} pixels.`,
  `In the pill look an item is ${insidePill} pixels shorter than its group.`,
  "The corner of a pill group is half its height, in a row and in a column. A column is then a rounded rectangle around its first and last item, never a circle.",
  "In the outline look the items are joined. A hairline stands between them, never before the first or after the last.",
  "The line of a group and the hairlines between its items are the ink of the color at 40 percent.",
  "The group sets the look, the size and the color of all its items.",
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
