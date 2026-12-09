import { emptyMeasures as measures } from "@pcx-agency/design-system/measures/empty";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the empty place already follows. The owner sets the rules.
export const EmptyRules = function EmptyRules() {
  const { room, words, gaps, actions, tile, mark, wash } = measures;
  const rules = [
    "An empty place stands where a list, a result or a screen has nothing in it yet, or nothing after a search. It says why, and it gives a person the next step.",
    `The column is centered, with ${room.vertical} pixels above and below, and its words are at most ${words} pixels wide, so a line never runs long.`,
    `The tile has ${gaps.tile} pixels under it, the description has ${gaps.title} pixels above it, and the actions have ${gaps.actions} pixels above them.`,
    `The actions stand in a row that wraps, ${actions} pixels apart, with the main action last. Every action leads out of the empty place: it fills the place, or it clears the search that emptied it.`,
    "No frame stands around the place by default. The outline draws a dashed hairline in the quiet line, because nothing is there yet.",
    `The title is a real heading in the sub-heading style, of the third level unless the caller sets another. The description is a real paragraph in the body style, in the muted ink.`,
    `The mark stands in a tile of ${tile} pixels with the corner of a control: a hairline, a field of the ink at ${wash} percent, and a mark of ${mark} pixels in that ink. A screen reader skips it, because the title says what the place is.`,
    "The tile takes the brand color of the role of the place: Deep Tech Purple for the frame, Electric Blue by default, Digital Pink for a place that failed to load, and the rare Innovation Yellow for a point such as a due day.",
    "The main action takes the brand color of the tile, so a place is one color. A second action stands before it in the ink, in the outline look.",
    "Innovation Yellow in the light theme is its amber ink, the dark tone that can be read: an amber mark and line on a beige field, as the warning of the Color page is.",
    "The mark of every color reaches three to one on the field of its tile, in both themes.",
    "A place that appears after a search or a filter is a status. Some screen readers pass over a status that appears with its words, so a count that stays in the page says the news too.",
    "The place takes no focus. Tab moves to its actions in the order they stand, and Enter or Space presses one.",
    "The place has no motion: it appears and goes at once.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the empty place already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
