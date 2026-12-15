import { radioGroupMeasures as measures } from "@pcx.agency/design-system/measures/radio-group";

import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the radio group, in words.
const rules = [
  "A circle with a label beside it is a choice of the Field, which centers the circle on the first line of the label. A row built by hand leaves the circle off the middle of its label.",
  `A circle is ${measures.circle} pixels across. Chosen, it holds a dot of ${measures.dot} pixels in the ink of its fill.`,
  `A group lays its circles in a column with ${measures.gap} pixels between them, and in a row when it is horizontal.`,
  `The line is the ink of its color, off and chosen, so the circle is found on any ground. Off, the ground under the pointer takes that ink at ${measures.wash} percent.`,
  "The group sets the color, and its circles read it, so the circles of one group never differ in color.",
  "An error is set with `aria-invalid` on the group. Every circle then takes the error color whole, chosen or not: its line, its fill and its dot. A status is never said by color alone: a mark and words say it too.",
  "A disabled circle is half as strong and takes no press.",
  "Its focus is the outline of the Button, so every control that takes a press shows the same focus.",
  "The group is one stop in the tab order. The up and left arrow keys choose the circle before, the down and right arrow keys the one after, and they wrap around at the ends. Space chooses the circle with the focus.",
  "A group needs a name: an `aria-label`, or a Field around it. Each circle is named by a label whose `for` holds its ID.",
  `On a touch screen a circle takes a press within ${measures.touch} pixels each way.`,
  "Up to five choices that a person should see at once are a Radio group. A longer list is a Select, and a long list on a phone, or a form that must work before scripts load, is a Native select.",
];

export const RadioGroupRules = function RadioGroupRules() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
