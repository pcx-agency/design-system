import { typography } from "@pcx.agency/design-system/typography";

import { inputMeasures } from "./input-data";
import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The letters of the input, which a phone reads to decide whether to zoom the page.
const body = typography.styles.find((style) => style.key === "body");

// Only rules the input already follows. The owner sets the rules.
const rules = [
  `An input has one size, at the height of the default Button: ${inputMeasures.height} pixels. A caller that needs another size builds it on top of this part.`,
  `The line at rest is Slate, the color of quiet lines. It reaches ${inWords(inputMeasures.lineContrast).toLowerCase()} to one against the ground, in both themes.`,
  "An error is set with `aria-invalid`. A warning and a success are set with `data-status` on a wrapper around the input.",
  "A status is never said by color alone: the line, a mark and words carry it together.",
  "Its focus is the outline of the Button. It stands outside the line of the input, so a status stays in sight.",
  "A disabled input is half as strong and takes no press.",
  "The `type` of an input says what is typed, so a phone shows the right keyboard.",
  "Every input has a name: a label whose `for` holds its ID, or an `aria-label`.",
  `On a touch screen the letters are never under ${body?.size} pixels, so a phone doesn't zoom the page.`,
];

export const InputRules = function InputRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the input already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
