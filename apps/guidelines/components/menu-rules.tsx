import { menuMeasures as measures } from "@pcx-agency/design-system/measures/menu";
import { typography } from "@pcx-agency/design-system/typography";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the menu, so a size is never typed twice. Only rules
// the menu already follows. The owner sets the rules.
export const MenuRules = function MenuRules() {
  const semiBold = typography.weights.find(
    (weight) => weight.key === "semi-bold",
  );
  const rules = [
    `The panel is at least ${measures.panel.minimumWidth} pixels wide, with ${measures.panel.padding} pixels of padding, and sits ${measures.panel.offset} pixels from its trigger and ${measures.windowRoom} pixels inside the window.`,
    `The panel takes the field of the top bar: the ground at ${measures.panel.wash} percent, with a blur of ${measures.panel.blur} pixels, inside a hairline in the strong line. It has no shadow.`,
    `A row is ${measures.row.height} pixels tall, with ${measures.row.padding} pixels of padding at each side and a gap of ${measures.row.gap} pixels. It doesn't grow on a touch screen.`,
    `A row is set in the small style at the semi-bold weight, ${semiBold?.value}, as a button is.`,
    `The corner of a row is the corner of the panel less the ${measures.panel.padding} pixels of padding.`,
    `An icon in a row is ${measures.icon} pixels, in the muted ink. A check or a dot stands in a column of ${measures.icon} pixels at the start, and the dot is ${measures.dot} pixels.`,
    "The row under the pointer or the keyboard is a solid field in Electric Blue, and its text, icon and shortcut take the letters of that field.",
    `A disabled row is half as strong and takes no pointer. The panel moves and fades in ${measures.motion} milliseconds, and it only appears with reduced motion.`,
    "A row that deletes stands last, under a line, in the error ink, and it asks before it deletes.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the menu already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
