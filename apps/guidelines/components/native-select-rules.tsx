import { nativeSelectMeasures as measures } from "@pcx-agency/design-system/measures/native-select";

import { nativeSelectSizes } from "./native-select-data";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

const heights = nativeSelectSizes.map((size) => size.height);

// Only rules the native select already follows, with the sizes read from its data. The owner
// sets the rules.
const rules = [
  `The native select has the heights of a button and an input: ${heights.slice(0, -1).join(", ")} and ${heights.at(-1)} pixels.`,
  "It takes the look of an input: the same line, corner and size of letters. The line at rest is Slate, the color of quiet lines.",
  "A select is pressed like a button, so its letters have the weight of a button at every size.",
  `The room at the start is ${measures.padding.start.small}, ${measures.padding.start.default} and ${measures.padding.start.large} pixels, the room of an input. A width goes on the wrapper, and the select fills it.`,
  `The browser's own arrow is gone. The chevron is ${measures.icon} pixels, in the muted ink, at the end, and it takes no press.`,
  "The options and the groups take the ground and the ink of the theme, so the browser's list reads in the dark theme.",
  "An error turns the line to the error ink, from aria-invalid. A warning or a success does the same from a data-status on anything around the select.",
  "A status never leans on color alone: the line, a mark and words carry it together.",
  "Take the native select for a long list on a phone, where the system picker is the best one, and for a form that must work before scripts load.",
  "Take the select instead where rows need a check, a name over a group, many values, or the panel of the menu.",
  "The select needs a name: a label whose for is its ID, or an aria-label.",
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
