import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the colors, in words.
const rules = [
  "A component takes its colors from the roles, never from a raw shade, so one change to a role reaches every part in both themes.",
  "Letters on a fill reach AA in both themes, the floor WCAG sets for text.",
  "A component has no gradient, no glow and no shadow, in any state.",
  "A status is never said by color alone: a mark and words say it too, so a reader who can’t tell the colors apart still reads it.",
  "A warning takes Innovation Yellow. In the light theme it is its amber on a beige field, because yellow words don’t reach AA on a light ground. In the dark theme it is yellow itself.",
];

export const ColorRules = function ColorRules() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
