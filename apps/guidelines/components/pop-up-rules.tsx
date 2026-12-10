import { popUpMeasures as measures } from "@pcx-agency/design-system/measures/pop-up";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the pop-up already follows, with the numbers read from its measures. The owner
// sets the rules.
const rules = [
  `The panel is the panel of the Menu: a hairline in the strong line, the ground at ${measures.wash} percent with a blur of ${measures.blur} pixels, and no shadow.`,
  `It is ${measures.width} pixels wide, with ${measures.padding} pixels of padding and ${measures.gap} pixels between its blocks. Its words wrap inside it.`,
  `The title is in the sub-heading style, and the words under it in the small style, in the muted ink, ${measures.header} pixels below.`,
  `The actions of a pop-up stand ${2 * measures.gap} pixels under its last block, the main one last and a second one before it in the ghost look. A button that only closes the panel is the pop-up's close part, \`PopUpClose\`.`,
  `The panel sits ${measures.offset} pixels from its trigger and ${measures.windowRoom} pixels inside the window. With no room on its side, it opens on the other one, and it never grows taller than the room left.`,
  `The panel fades and moves ${measures.move} pixels from its trigger in ${measures.motion} milliseconds. With reduced motion it only appears.`,
  "The page stays alive behind it: nothing is locked and no scrim is drawn. A press outside the panel closes it.",
  "Enter or Space on the trigger opens it, and the focus moves to the first thing inside it that takes the keyboard. Tab moves through what is inside. Escape closes it, and the focus returns to the trigger.",
  "The panel is named by its title, so every pop-up has one. Without a title it has no name for a screen reader.",
  "A closed pop-up is not in the page. Nothing of it is drawn, read or reached.",
];

export const PopUpRules = function PopUpRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the pop-up already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
