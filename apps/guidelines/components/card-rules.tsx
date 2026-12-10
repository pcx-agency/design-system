import { buttonMeasures } from "@pcx-agency/design-system/measures/button";
import { measuresForCard as measures } from "@pcx-agency/design-system/measures/card";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The levels of a heading, in words, so the level of the title is read from the measures.
const ordinals = {
  2: "second",
  3: "third",
  4: "fourth",
  5: "fifth",
  6: "sixth",
} as const;

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the card already follows. The owner sets the rules.
export const RulesForCard = function RulesForCard() {
  const { padding, gap, columns, level } = measures;
  const least = inWords(columns.least).toLowerCase();
  const most = inWords(columns.most).toLowerCase();
  const rules = [
    "A card is plain markup. No Base UI part stands under it, and it takes no role of its own, so a screen reader meets only the heading, the words and the controls inside it.",
    "A card never holds another card, and cards never stand in a row of boxes. Several cards stand in a group, with one frame around all of them and one hairline between two neighbors.",
    `The card is a hairline in the quiet line, with ${padding} pixels of room inside and ${gap} pixels between its blocks. It has no fill, no shadow and no ring, and it is never drawn in the frame color.`,
    "A picture stands first, inside the room of the card, held at its ratio by the Aspect ratio, with a corner smaller than the corner of the card. So its edges line up with the title and the words under it.",
    "The footer has no fill and no line. The main action stands last, at the end, and a second action stands before it, in the ghost look. What is not an action, such as the team or the due day, stands at its start.",
    "A card is made pressable with one real link inside its title, never with a press handler on a `div`. An unseen box of the link covers the card, so the title still names the link.",
    "A link or a button inside a linked card stands above the unseen box, so it keeps its own press. The action stands right after the title in the markup, so the keyboard reaches it in order.",
    "Tab moves to the link of a card, and on to each button or link inside it, in the order they stand. Enter follows a link, and Enter or Space presses a button.",
    "Its focus outline is the outline of the Button, drawn around the whole card from the keyboard, so a person sees the whole card is the link.",
    `The title is a real heading, the ${ordinals[level]} level by default. The caller sets its level one below the heading the card stands under, so the outline of the page holds.`,
    `On a touch screen the unseen box takes a press within ${buttonMeasures.touch} pixels each way.`,
    `A group stands side by side from the tablet width, in rows of ${least}, and stacked below it. A group of ${most} takes rows of ${most} from the wide width. Its cards are as tall as the tallest, and each footer keeps to the bottom.`,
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
