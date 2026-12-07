import { selectMeasures as measures } from "@pcx-agency/design-system/measures/select";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";
import { selectSizes } from "./select-data";

const heights = selectSizes.map((size) => size.height);

// Only rules the select already follows, with the sizes read from its data. The owner sets
// the rules.
const rules = [
  `The trigger has the heights of a button and an input: ${heights.slice(0, -1).join(", ")} and ${heights.at(-1)} pixels.`,
  "The trigger takes the look of an input: the same line, corner and size of letters. The line at rest is Slate, the color of quiet lines.",
  "A select is pressed like a button, so its letters have the weight of a button at every size: the value and the rows of its list.",
  `The room at the start is ${measures.padding.start.small}, ${measures.padding.start.default} and ${measures.padding.start.large} pixels, the room of an input, and the chevron stands ${measures.padding.end.small} or ${measures.padding.end.default} pixels from the end.`,
  `The value stands at the start and the chevron at the end, ${measures.icon} pixels, in the muted ink. Without a value, the placeholder is in the muted ink.`,
  "An error turns the line to the error ink, from aria-invalid or data-invalid on the trigger. A warning or a success does the same from a data-status on anything around it.",
  "A status never leans on color alone: the line, a mark and words carry it together.",
  `The panel is the panel of the menu: rows of ${measures.row.height} pixels, ${measures.panel.padding} pixels of padding, and a hairline in the strong line. It opens in ${measures.motion} milliseconds.`,
  `The panel opens under its trigger and never over it, ${measures.panel.offset} pixels away, ${measures.windowRoom} pixels inside the window, and at least as wide as the trigger and never narrower than ${measures.panel.minimumWidth} pixels, the panel of the menu.`,
  `The chosen row shows a check in a column of ${measures.icon} pixels at its start. A name stands over a group, and a line divides one group from the next.`,
  "Outside a field, a select takes a select label or an aria-label. Inside a field, the field names it. The select label is not a native one, so a press on it moves the focus to the trigger and opens nothing.",
  "The keyboard, the type-ahead and the screen reader come from Base UI. Take the native select instead for a long list on a phone, or for a form that must work before scripts load.",
];

export const SelectRules = function SelectRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the select already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
