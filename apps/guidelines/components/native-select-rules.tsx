import { nativeSelectMeasures as measures } from "@pcx.agency/design-system/measures/native-select";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the native select already follows, with the numbers read from its measures. The
// owner sets the rules.
const rules = [
  "The native select is for a long list on a phone, where the system picker is best, and for a form that must work before scripts load.",
  "Rows that need a check, a name over a group, many values or the panel of the Menu take the Select instead.",
  `The native select has one size, at the height of the default Button and of the Input: ${measures.height} pixels. A caller that needs another size builds it on top of this part.`,
  "It takes the look of the Input: the same line, corner and size of letters. The line at rest is Slate, the color of quiet lines.",
  "A select is pressed like a button, so its letters have the weight of the Button.",
  `The room at the start is ${measures.padding.start} pixels, the room of the Input. A width goes on the wrapper, and the select fills it.`,
  `The browser's own arrow is gone. The chevron is ${measures.icon} pixels, in the muted ink, at the end, and it takes no press.`,
  "With no value yet, the first row asks for one, and the select shows it in the muted ink, as the placeholder of the Select. A chosen value is in the ink.",
  "The options and the groups take the ground and the ink of the theme, so the browser's list reads in the dark theme.",
  "An error turns the line to the error ink, from `aria-invalid`. A warning or a success does the same from a `data-status` on anything around the select.",
  "A status is never said by color alone: the line, a mark and words carry it together.",
  "A disabled native select is half as strong and takes no press.",
  "The native select needs a name: a label whose `for` holds its ID, or an `aria-label`.",
];

export const NativeSelectRules = function NativeSelectRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the native select already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
