import { itemMeasures as measures } from "@pcx-agency/design-system/measures/item";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the item already follows. The owner sets the rules.
export const ItemRules = function ItemRules() {
  const { row, lines, media, wash, reach, lineRoom, touch, actions } = measures;
  const rules = [
    "An item is one row of a list, and it has no box of its own. A group is a real list with a list item for each row, and the dashed hairline parts the rows.",
    `A row is at least ${row.height} pixels tall, with ${row.padding} pixels above and below and ${row.gap} pixels between its media, its words and its end.`,
    `The name is ${lines.title} pixels at the semi-bold weight, close over a second line of ${lines.description} pixels in the muted ink. Each line is ${lines.height} pixels tall, with no room between the two.`,
    `What stands at the start is ${media.height} pixels tall, as tall as the two lines of words: an icon of ${media.mark} pixels, a tile, an Avatar or a picture ${media.picture} pixels wide.`,
    "The media, the words and the end share one middle line. Where the second line wraps, the media and the end stay level with the first two lines.",
    "A tile takes a brand color, as the Avatar does: its icon and its line in the ink of that color, on a wash of the same ink.",
    "In the light theme Innovation Yellow is its amber on a beige tile, and in the dark theme it is yellow itself.",
    `A value at the end is in the muted ink, in tabular figures. Actions stand ${actions} pixels apart, and the main one stands last.`,
    "The second line wraps and is never cut short, because a clamp hides words that a person has no way to read.",
    `A link in the name makes the whole row pressable. Under the pointer its box takes the ink at ${wash} percent and reaches ${reach} pixels past the row, ${lineRoom} pixels clear of the dashed lines.`,
    "Under the pointer the wash fades in, and with reduced motion it only appears.",
    "Tab moves to the link of each row, then to each control at its end. Enter follows a link, and Enter or Space presses a button. A row with no link takes no focus.",
    "Its focus outline is the outline of the Button, around the whole row and not around the name.",
    `The box is always taller than the ${touch} pixels of a touch target. Buttons and switches at the end stand above it and stay pressable on their own.`,
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the item already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
