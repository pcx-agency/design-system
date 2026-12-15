import { alertDialogMeasures as measures } from "@pcx.agency/design-system/measures/alert-dialog";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the alert dialog already follows, with the numbers read from its measures. The
// owner sets the rules.
const rules = [
  "A button that deletes is Digital Pink, and it stands in an alert dialog, which asks first. The action is the filled look, last in the footer.",
  "The alert dialog has the surface of the Dialog: the solid ground with the strong line, on a flat scrim, as wide as the window less " +
    `${measures.windowRoom} pixels at each side and never wider than ${measures.width} pixels.`,
  `It has ${measures.padding} pixels of padding and ${measures.gap} pixels between its blocks. It is never taller than the window less ${measures.windowRoom} pixels at the top and the bottom, and scrolls inside itself. The page behind it doesn't scroll while it is open.`,
  `The actions stand ${measures.footerRoom} pixels under the last block: the action last, at the end on a wide screen and on top on a phone. The cancel is the ghost look in the ink, so the action stands out.`,
  `It fades and rises ${measures.rise} pixels in ${measures.motion} milliseconds. With reduced motion it only appears.`,
  "It has no close button: a person must choose. A press outside never closes it. Escape, the cancel and the action do.",
  "The focus moves into the alert dialog when it opens, and returns to its trigger when it closes. On a touch screen it moves to the alert dialog itself, so the keyboard doesn't rise.",
  "The cancel stands first in the markup, so it takes the first focus. Tab and Shift with Tab move between the two buttons and wrap around, never to the page behind it. Enter or Space on the trigger opens it.",
  "It needs a title, which is its name, and a description, which says what the choice does. A screen reader says it is an alert dialog.",
  "A closed alert dialog is not in the page. Nothing of it is drawn, read or reached.",
  "The action closes the alert dialog when it is pressed. To keep it open while work runs, the caller holds `open` on the alert dialog and makes the action a plain Button.",
  "When the choice deletes the thing its trigger stood on, `finalFocus` sends the focus to the next control of the page, never to the page body.",
];

export const AlertDialogRules = function AlertDialogRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the alert dialog already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
