import { tableMeasures as measures } from "@pcx-agency/design-system/measures/table";

import { storyProjects } from "./project-story";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the table already follows, each in the fewest words a builder needs. The owner sets the rules.
export const TableRules = function TableRules() {
  const { row, gap, side, wash, hover } = measures;
  const rules = [
    "A real table: a caption, a head, a body and a foot. Every heading has a scope, and a column in order sets aria-sort.",
    `A row of one line is ${row.height} pixels tall and a row of two lines ${row.double}, with ${gap} pixels between columns. The lines are as wide as the table, and the words stand ${side} pixels in at each end.`,
    "A number stands at the end of its column, under its heading, in tabular figures at the semi-bold weight. A date is words and stands at the start.",
    "Words keep to one line, so a name never breaks. A table wider than its room scrolls inside itself, with a hairline at each side that hides more.",
    `A selected row takes Electric Blue at ${wash} percent, and a row that takes a press takes the ink at ${hover} percent under the pointer. The fill is flat, exactly as wide as the lines, and the lines never move.`,
    `A check box and the menu of a row say the name of their row, such as Select ${storyProjects.studio.name}.`,
    "Tab reaches the table that scrolls, then each control in turn. The arrow keys scroll the table, and Enter or Space presses a heading that sorts.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the table already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
