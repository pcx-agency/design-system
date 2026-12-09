import { alertMeasures as measures } from "@pcx-agency/design-system/measures/alert";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the alert already follows. The owner sets the rules.
export const AlertRules = function AlertRules() {
  const { field, tile, actions, descriptionWidth } = measures;
  const rules = [
    "An alert is a message in the page about the page. A message in a layer is a Dialog, and one that asks for an answer is an Alert dialog.",
    `The shape is a field of the ink of the status at ${field.wash} percent, with a hairline of that ink at ${field.line} percent and the corner of a control. Its room inside is ${field.padding} pixels.`,
    `The sign of the status stands in a small tile of ${tile.size} pixels, a wash of the ink of the status, on the line of the title. The sign is drawn alone at ${tile.mark} pixels in that ink, tone on tone. An unseen word names the status for a screen reader, so it is never shown by color alone.`,
    "A warning takes the ink of its role as the other statuses do. In the light theme that is the amber of Innovation Yellow on a beige field, the warning of the Color page, and in the dark theme it is yellow itself.",
    "The title is bold in the sub-heading style and in the ink of the page: the words are the loud part, and the color stays in the tile, the field and the line. It is a paragraph, and a heading where level is set.",
    `The description is in the body style and at most ${descriptionWidth} pixels long. A link in it is semi-bold and underlined.`,
    `One or two small buttons stand ${actions.room} pixels under the words: the main one in the color of the status, then a ghost one. A close button stands at the end of the title.`,
    "On a phone the words and the actions take the full width under the tile, so nothing is squeezed.",
    "An alert is role status by default, which waits for a pause in the speech. isUrgent makes it role alert, which interrupts. Only an error that a person must act on now is urgent.",
    "A screen reader reads an alert when its words change, so an alert that changes stays in the page and takes new words. An urgent alert is also read when it is put into the page. An alert that is in the page when it loads is not read at all.",
    "An alert takes no focus itself. Tab moves to its buttons and links, Enter or Space presses them, and closing moves the focus to what takes the place of the alert.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the alert already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
