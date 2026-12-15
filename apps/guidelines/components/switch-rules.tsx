import { measuresForSwitch as measures } from "@pcx.agency/design-system/measures/switch";

import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the switch, in words.
const rules = [
  "A switch with a label beside it stands in a Field with the `inline-end` layout, at the end of the row, centered on the first line of the label. A row built by hand loses that line, because the Field is what centers the switch.",
  `The track is ${measures.width} pixels wide and ${measures.height} high, a pill, with a thumb of ${measures.thumb} pixels.`,
  `The line and the thumb are the ink of its color when it is off, so the switch is found on any ground. Under the pointer the ground takes that ink at ${measures.wash} percent.`,
  `On, the track is its fill, with a line in the ink of its color. The thumb takes the ink of the fill and moves ${measures.travel} pixels to the end.`,
  "In an error the whole switch takes the error color, on or off: its line, its fill and its thumb. It is never half in its own color. A status is never said by color alone: a mark and words say it too.",
  "A disabled switch is half as strong and takes no press.",
  "Its focus is the outline of the Button, so every control that takes a press shows the same focus.",
  `The thumb slides in ${measures.motion} milliseconds. With reduced motion it jumps.`,
  "Enter or Space turns it on and off.",
  "The switch has no label of its own: a label whose `for` holds its ID names it, or a Field does.",
  `On a touch screen it takes a press within ${measures.touch} pixels each way.`,
  "A switch takes hold the moment it moves, so its screen has nothing to save. A choice that waits for the send of a form is a Check box.",
];

export const RulesForSwitch = function RulesForSwitch() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
