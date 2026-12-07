import { inputMeasures, inputSizes } from "./input-data";
import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

const heights = inputSizes.map((size) => size.height);

// Only rules the input already follows. The owner sets the rules.
const rules = [
  `An input has the heights of a button: ${heights.slice(0, -1).join(", ")} and ${heights.at(-1)} pixels.`,
  `The line at rest is Slate, the color of quiet lines. It reaches ${inWords(inputMeasures.lineContrast).toLowerCase()} to one against the ground, in both themes.`,
  "An error is set with aria-invalid. A warning and a success are set with data-status on a wrapper around the input.",
  "A status never leans on color alone: the line, a mark and words carry it together.",
  "Every input has a name: a label that points to it with for, or an aria-label.",
  "The type of an input says what is typed, so a phone shows the right keyboard.",
  "The letters grow with the size. Their weight and their spacing are the same at every size.",
  "On a touch screen the letters are never under 16 pixels, so a phone doesn't zoom the page.",
  "The focus outline is the strong line, in the focus color, and it stands outside the line of the input.",
  "A disabled input is at half opacity and takes no press.",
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
