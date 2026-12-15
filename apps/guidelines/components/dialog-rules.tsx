import { dialogMeasures as measures } from "@pcx.agency/design-system/measures/dialog";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the dialog already follows, with the numbers read from its measures. The owner
// sets the rules.
const rules = [
  `The dialog stands in the middle of the window, as wide as the window less ${measures.windowRoom} pixels at each side, and never wider than its width: ${measures.widths.small}, ${measures.widths.default} or ${measures.widths.large} pixels.`,
  `The default width is ${measures.widths.default} pixels, for a form. Small is for one short choice or one field, and large for a list or fields in two columns. Each dialog takes one of the three, never one in between, and the Alert dialog takes the default.`,
  `It is never taller than the window less ${measures.windowRoom} pixels at the top and the bottom. What is longer scrolls in its body, between the head and the actions, which keep their place. The body takes the keyboard, and the page behind stays where it is.`,
  `It has ${measures.padding} pixels of padding and ${measures.gap} pixels between its blocks. It is the solid ground with the strong line, on a flat scrim with no blur.`,
  `The footer has no fill and no line, and stands ${measures.footerRoom} pixels under the last block. The main action stands last and, on a phone, on top. A second action, such as Cancel, stands before it in the ghost look of the ink.`,
  `It fades and rises ${measures.rise} pixels in ${measures.motion} milliseconds. With reduced motion it only appears.`,
  "A press outside the dialog closes it. An action that deletes asks first in an Alert dialog, which no press outside closes.",
  "The focus moves into the dialog when it opens, and returns to its trigger when it closes. On a touch screen it moves to the dialog itself, so the keyboard doesn't rise.",
  "Escape closes it. Tab and Shift with Tab move through what the dialog holds and wrap around, never to the page behind it. Enter or Space on the trigger opens it.",
  "A dialog needs a title: it is the name a screen reader says when the dialog opens. A dialog without one has no name.",
  `A close button stands in the corner, named by \`closeLabel\`, which is "Close" by default. The head keeps ${measures.closeClearance} pixels clear at its end, so a long name never runs under it.`,
  "A closed dialog is not in the page. Nothing of it is drawn, read or reached.",
];

export const DialogRules = function DialogRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the dialog already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
