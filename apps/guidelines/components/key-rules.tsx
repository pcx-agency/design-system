import { keyMeasures as measures } from "@pcx-agency/design-system/measures/key";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the key already follows, with the numbers read from its measures. The owner sets
// the rules.
export const KeyRules = function KeyRules() {
  const { height, width, padding, line, gap, contrast } = measures;
  // The contrast of the letters holds a half, as in four and a half to one.
  const lettersWhole = Math.floor(contrast.letters);
  const isLettersHalf = contrast.letters - lettersWhole === 0.5;
  const rules = [
    `A key is a real \`kbd\` element, ${height} pixels tall and at least ${width} wide, with ${padding} pixels of room at each side of its sign. A group of keys is a \`kbd\` around them, with ${gap} pixels between the keys.`,
    "A shortcut never stands alone. Every action it starts also stands in a button or a menu, because a touch screen has no keys.",
    `A key has a hairline of ${inWords(line).toLowerCase()} pixel in the quiet line, the mono family in the small style and the ink for its letters. It has no fill, no bevel and no shadow.`,
    "A key that shows a sign is given the name of its key, never the sign as text, and a screen reader reads the name in place of the sign.",
    "The key draws the sign with the stroke of the icons, at the height of a capital, the same in every browser.",
    "The key draws the signs of Command, Shift, Option, Control, Enter, Backspace, Tab and Escape, and the four arrow keys.",
    "A plus sign between two keys is written by the caller that needs one. The group never draws it.",
    `Inside a Hint the line and the letters take the ground, so the keys read on the dark field. The letters reach ${inWords(lettersWhole).toLowerCase() + (isLettersHalf ? " and a half" : "")} to one, and the line ${inWords(contrast.line).toLowerCase()} to one, in both themes.`,
    "Inside the highlighted row of the Menu the keys take the letters of the solid field of the row. The Menu hides its shortcut from a screen reader, so the row names its keys with `aria-keyshortcuts`.",
    "The words of a key stay selectable, so a person can copy a shortcut. A key is a picture of a key: it takes no focus, no press and no key of its own.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the key already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
