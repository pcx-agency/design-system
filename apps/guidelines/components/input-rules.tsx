import { typography } from "@pcx.agency/design-system/typography";

import { inputMeasures } from "./input-data";
import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section } from "./section";

// The letters of the input, which a phone reads to decide whether to zoom the page.
const body = typography.styles.find((style) => style.key === "body");

// The rules of the input, in words.
const rules = [
  `An input has one size, at the height of the default Button: ${inputMeasures.height} pixels. A caller that needs another size builds it on top of this part.`,
  `The line at rest is Slate, the color of quiet lines. It reaches ${inWords(inputMeasures.lineContrast).toLowerCase()} to one against the ground, in both themes.`,
  "An error is set with `aria-invalid`. A warning and a success are set with `data-status` on a wrapper around the input, because ARIA has a state for an invalid value and none for a warning or a success.",
  "A status is never said by color alone: the line, a mark and words carry it together.",
  "Its focus is the outline of the Button. It stands outside the line of the input, so a status stays in sight.",
  "A disabled input is half as strong and takes no press.",
  "The `type` of an input says what is typed, so a phone shows the right keyboard.",
  "Every input has a name: a label whose `for` holds its ID, or an `aria-label`, so a screen reader says what the input asks for.",
  `On a touch screen the letters are never under ${body?.size} pixels, so a phone doesn't zoom the page.`,
];

export const InputRules = function InputRules() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
