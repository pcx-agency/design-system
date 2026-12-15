import { selectMeasures as measures } from "@pcx.agency/design-system/measures/select";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the select already follows, with the numbers read from its measures. The owner
// sets the rules.
const rules = [
  "The keyboard, the type-ahead and the screen reader come from Base UI.",
  "A long list on a phone, or a form that must work before scripts load, takes the Native select instead.",
  `The trigger has one size, at the height of the default Button and of the Input: ${measures.height} pixels. A caller that needs another size builds it on top of this part.`,
  "The trigger takes the look of the Input: the same line, corner and size of letters. The line at rest is Slate, the color of quiet lines.",
  "The select is pressed like a button, so its letters have the weight of the Button: the value and the rows of its list.",
  `The room at the start is ${measures.padding.start} pixels, the room of the Input, and the chevron stands ${measures.padding.end} pixels from the end.`,
  `The value stands at the start and the chevron at the end, ${measures.icon} pixels, in the muted ink. Without a value, the placeholder is in the muted ink.`,
  `The panel is the panel of the Menu: rows of ${measures.row.height} pixels, ${measures.panel.padding} pixels of padding and a hairline in the strong line.`,
  `The panel opens under its trigger and never over it, ${measures.panel.offset} pixels away, ${measures.windowRoom} pixels inside the window, and at least as wide as the trigger and never narrower than ${measures.panel.minimumWidth} pixels, the panel of the Menu.`,
  `The chosen row shows a check in a column of ${measures.icon} pixels at its start. A name stands over a group, and a line divides one group from the next.`,
  "An error turns the line to the error ink, from `aria-invalid` or `data-invalid` on the trigger. A warning or a success does the same from a `data-status` on anything around it.",
  "A status is never said by color alone: the line, a mark and words carry it together.",
  "A disabled select is half as strong and takes no press.",
  `The panel opens in ${measures.motion} milliseconds. With reduced motion it only appears.`,
  "Outside a Field, the select takes a `SelectLabel` or an `aria-label`. Inside a Field, the Field names it. The `SelectLabel` is not a native label, so a press on it moves the focus to the trigger and opens nothing.",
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
