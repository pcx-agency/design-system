import { inputGroupMeasures } from "@pcx-agency/design-system/measures/input-group";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

const { height, mark, padding, buttonHeight, buttonInset } = inputGroupMeasures;

// Only rules the input group already follows. The owner sets the rules.
const rules = [
  `A group has one size, at the height of the default button: ${height} pixels. A project that needs another size builds it in the project, on top of this part.`,
  `The room at each side follows the field: ${padding} pixels.`,
  "The line, the corner and the letters are the field's. The input inside has none of its own.",
  "At rest the line is Slate, the color of quiet lines. An error, a warning and a success change it to their ink.",
  "The focus outline is the strong line in the focus color, around the whole group and outside its line, whether the input or a button inside has the focus.",
  "A button inside that has the focus also draws a line inside its own edge, so it is plain that the button has the focus.",
  `A mark is ${mark} pixels, and marks and words in an add-on take the muted ink.`,
  `A button inside the group stands ${buttonInset} pixels from the line, so it is ${buttonHeight} pixels tall. Its corner follows the corner of the line.`,
  "A press on an add-on that is not a button moves the focus to the input.",
  "A disabled group is half as strong and takes no press, and the input and the buttons inside are disabled with it.",
  "The group has no role of its own. The input inside is named by a label with for, by a Field around the group, or by its own aria-label.",
  "Inside a disabled Field, set disabled on the group too. The input follows the field by itself, but a button inside does not, and it would still take the Tab key in a dimmed group.",
  "A button with only a mark needs an aria-label.",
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
