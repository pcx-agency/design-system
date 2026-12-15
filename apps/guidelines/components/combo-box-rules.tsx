import { comboBoxMeasures as measures } from "@pcx.agency/design-system/measures/combo-box";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a number is never typed twice. Only rules
// the combo box already follows, and the keys verified in Base UI's code. The owner sets the
// rules.
export const ComboBoxRules = function ComboBoxRules() {
  const { height, row, icon, chip, panel, windowRoom, motion } = measures;
  const rules = [
    "The field is the Input group: the input, the chevron that opens the list, and a button that clears the choice where the caller sets `hasClearButton`. The input is the one Tab stop.",
    `The field has one height, ${height} pixels, the height of the Input and of the Select. It takes no size, so it stands at the same height in any form.`,
    `The panel is the panel of the Menu, as wide as the field, ${panel.offset} pixels under it and ${windowRoom} pixels inside the window. It is never taller than the room the window leaves.`,
    `A row is ${row.height} pixels tall, the row of the Select, and the chosen row shows a check in a column of ${icon} pixels at its start.`,
    "The row under the pointer or the keyboard is a solid field in Electric Blue, and its words and its check take the letters of that field.",
    "A name stands over a group of choices, and a line divides one group from the next. When nothing matches, the panel says so in words, and a screen reader hears them.",
    `With several choices, each one is a chip ${chip.height} pixels tall in the field, with a button that removes it. The field grows down with its chips and never scrolls sideways.`,
    "An error turns the line to the error ink, from `data-invalid` or `aria-invalid`. A status is never said by color alone: the Field shows its mark and words.",
    "A disabled combo box is half as strong and takes no press.",
    `The panel opens in ${motion} milliseconds. With reduced motion it only appears.`,
    "Typing filters the list, and the up and down arrow keys move through it while the focus stays in the field. Enter chooses the row, and Escape closes the panel.",
    "Escape in a closed field clears the choice. Home and End move the cursor in the words typed, not in the list.",
    "With chips, Backspace in an empty input removes the last chip. The left arrow key at the start of the input moves to the chips, and Backspace or Delete removes the chip with the focus.",
    "A combo box stands in a Field with its label, so a screen reader names it.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the combo box already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
