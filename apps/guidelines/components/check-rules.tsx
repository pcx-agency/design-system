import { measuresForCheck as measures } from "@pcx.agency/design-system/measures/check";

import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the check, in words.
const rules = [
  "A box with a label beside it is a choice of the Field, which centers the box on the first line of the label. A row is never built by hand.",
  `A box is ${measures.box} pixels square, with half the corner of a control, because the whole corner would round it into a circle, the shape of a radio.`,
  `The line is the ink of its color, off and on, so the box is found on any ground. Off, the ground under the pointer takes that ink at ${measures.wash} percent.`,
  "On or indeterminate, the box is its fill, with the check or the dash in the ink of the fill.",
  `The check is ${measures.mark} pixels at a stroke of ${measures.stroke}. The dash is ${measures.dash.width} pixels wide and ${measures.dash.height} high.`,
  "In an error the whole box takes the error color, on or off: its line, its fill and its check. It is never half in its own color. A status is never said by color alone: a mark and words say it too.",
  "A disabled box is half as strong and takes no press.",
  "Its focus is the outline of the Button, so every control that takes a press shows the same focus.",
  "Space turns the box on and off, and Enter never does, as on the check box of the browser.",
  "The box has no label of its own: a label whose `for` holds its ID names it, or a Field does.",
  `On a touch screen it takes a press within ${measures.touch} pixels each way.`,
  "A check box waits for the send of its form. A choice that takes hold the moment it changes is a Switch.",
];

export const RulesForCheck = function RulesForCheck() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
