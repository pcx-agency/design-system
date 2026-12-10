import { buttonMeasures } from "@pcx-agency/design-system/measures/button";
import { measuresForCard as measures } from "@pcx-agency/design-system/measures/card";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the card already follows. The owner sets the rules.
export const RulesForCard = function RulesForCard() {
  const { padding, gap, columns } = measures;
  const rules = [
    "A card is plain markup. No Base UI part stands under it, and it takes no role of its own, so a screen reader meets only the heading, the words and the controls inside it.",
    `The card is a hairline in the quiet line, with ${padding} pixels of room inside and ${gap} pixels between its blocks. It has no fill, no shadow and no ring, and it is never drawn in the frame color.`,
    "A card never holds another card, and cards never stand in a row of boxes. Several cards stand in a group, with one frame around all of them and one hairline between two neighbors.",
    "The title is a real heading, the third level by default. Set its level one below the heading the card stands under, so the outline of the page holds.",
    "A card is made pressable with one real link inside its title, never with a press handler on a div. An unseen box of the link covers the card, so the title still names the link.",
    "A link or a button inside a linked card stands above the unseen box, so it keeps its own press. The action stands right after the title in the markup, so the keyboard reaches it in order.",
    "The footer has no fill and no line. The main action stands last, at the end, and a second action stands before it, in the ghost look. What is not an action, such as the team or the due day, stands at its start.",
    "A picture stands first, inside the room of the card, held at its ratio by the Aspect ratio, with a corner smaller than the corner of the card. So its edges line up with the title and the words under it.",
    `A group stands side by side from the tablet width, in rows of ${columns.least}, and stacked below it. A group of ${columns.most} takes rows of ${columns.most} from the wide width. Its cards are as tall as the tallest, and each footer keeps to the bottom.`,
    "Tab moves to the link of a card, and on to each button or link inside it, in the order they stand. Enter follows a link, and Enter or Space presses a button.",
    `From the keyboard, the focus outline of the button stands around the whole card, so a person sees the whole card is the link. On a touch screen the unseen box takes a press within ${buttonMeasures.touch} pixels each way.`,
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the card already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
