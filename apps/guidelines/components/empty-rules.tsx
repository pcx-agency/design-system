import { emptyMeasures as measures } from "@pcx.agency/design-system/measures/empty";

import { RuleList } from "./rule-list";
import { Section } from "./section";

// The levels of a heading, in words, so the level of the title is read from the measures.
const ordinals = {
  2: "second",
  3: "third",
  4: "fourth",
  5: "fifth",
  6: "sixth",
} as const;

// The rules of the empty, in words.
export const EmptyRules = function EmptyRules() {
  const { room, words, gaps, actions, tile, mark, wash, level } = measures;
  const rules = [
    "An empty place stands where a list, a result or a screen has nothing in it yet, or nothing after a search. It says why, and it gives a person the next step.",
    `The column is centered, with ${room.vertical} pixels above and below, and its words are at most ${words} pixels wide, so a line never runs long.`,
    `The tile has ${gaps.tile} pixels under it, the description has ${gaps.title} pixels above it, and the actions have ${gaps.actions} pixels above them.`,
    `The actions stand in a row that wraps, ${actions} pixels apart, with the main action last. Every action leads out of the empty place: it fills the place, or it clears the search that emptied it.`,
    "No frame stands around the place by default. The outline draws a dashed hairline in the quiet line, because nothing is there yet.",
    `The title is a real heading in the sub-heading style, of the ${ordinals[level]} level unless the caller sets another. The description is a real paragraph in the body style, in the muted ink.`,
    `The icon stands in a tile of ${tile} pixels with the corner of a control: a hairline, a field of the ink at ${wash} percent, and an icon of ${mark} pixels in that ink. A screen reader skips it, because the title says what the place is.`,
    "The tile takes the brand color of the role of the place: Deep Tech Purple for the first place of a tool, before anything is made, Electric Blue by default, Digital Pink for a place that failed to load, and the rare Innovation Yellow for a point such as a due day.",
    "The main action takes the brand color of the tile, so a place is one color. A second action stands before it in the ink, in the ghost look, as in every footer.",
    "In the light theme Innovation Yellow is its amber on a beige tile, and in the dark theme it is yellow itself.",
    "The icon of every color reaches three to one on the field of its tile, in both themes.",
    "The place has no motion: it appears and goes at once.",
    "The place takes no focus. Tab moves to its actions in the order they stand, and Enter or Space presses one.",
    "A place that appears after a search or a filter is a status. It says nothing matched, suggests what to try and offers the action that clears it. Some screen readers pass over a status that appears with its words, so a count that stays in the page says the news too.",
    "A place that waits for content takes the mark of what it will hold, never the mark of a status, because nothing went wrong.",
  ];

  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
