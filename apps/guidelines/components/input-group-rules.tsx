import { inputGroupMeasures } from "@pcx-agency/design-system/measures/input-group";
import { typography } from "@pcx-agency/design-system/typography";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

const { height, mark, padding, buttonHeight, buttonInset } = inputGroupMeasures;

// The letters of the group, which a phone reads to decide whether to zoom the page.
const body = typography.styles.find((style) => style.key === "body");

// Only rules the input group already follows. The owner sets the rules.
const rules = [
  `A group has one size, at the height of the default Button: ${height} pixels. A caller that needs another size builds it on top of this part.`,
  `The room at each side follows the Input: ${padding} pixels.`,
  "The line, the corner and the letters are the group's. The input inside has none of its own.",
  `An icon is ${mark} pixels, and icons and words in an add-on take the muted ink.`,
  `A button inside the group stands ${buttonInset} pixels from the line, so it is ${buttonHeight} pixels tall. Its corner follows the corner of the line.`,
  "At rest the line is Slate, the color of quiet lines. An error, a warning and a success change it to their ink.",
  "Its focus is the outline of the Button. It stands around the whole group, whether the input or a button inside has the focus.",
  "A button inside that has the focus also draws a line inside its own edge, so it is plain that the button has the focus.",
  "A disabled group is half as strong and takes no press. The input and the buttons inside are disabled with it.",
  "Inside a disabled Field, the caller sets `disabled` on the group too. The input follows the Field by itself, but a button inside does not, and it would still take the Tab key in a dimmed group.",
  "A press on an add-on that is not a button moves the focus to the input.",
  "The group has no role of its own. The input inside is named by a label whose `for` holds its ID, by a Field around the group, or by its own `aria-label`.",
  "A button with only an icon needs an `aria-label`.",
  `On a touch screen the letters are never under ${body?.size} pixels, so a phone doesn't zoom the page.`,
];

export const InputGroupRules = function InputGroupRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the input group already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
