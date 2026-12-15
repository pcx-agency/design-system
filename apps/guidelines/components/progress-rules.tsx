import { progressMeasures } from "@pcx.agency/design-system/measures/progress";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The parts of a track, in words, so the share of the block of an unknown end is read from the
// measures: one third.
const shares: Record<number, string> = {
  2: "half",
  3: "third",
  4: "quarter",
};

const { track, motion, unknown } = progressMeasures;

// Only rules the progress already follows. The owner sets the rules.
const rules = [
  `The track is ${track.thickness} pixels thick, a pill. Its empty part is the quiet line of the system, and the indicator reaches ${inWords(track.contrast).toLowerCase()} to one against it, in every color and both themes.`,
  "The indicator is the same line in the ink of the color, so it is found on any ground. The default color is Electric Blue.",
  "A status is never said by color alone: the length, the value in words and the word Done say how far the work is.",
  `The width of the indicator moves in ${motion} milliseconds. With reduced motion it jumps.`,
  `With no known end the value is \`null\`, and a block ${inWords(unknown.width).toLowerCase()} ${shares[unknown.parts] ?? ""} of the track wide slides from the start to the end, again and again. With reduced motion it stands still in the middle of the track.`,
  "The bar takes no keys and no focus. A person reads it by moving through the page.",
  "The label names the bar for a screen reader. A progress with no label needs an `aria-label`, or it has no name.",
  "The value is written in text beside the bar. A screen reader reads the number from the bar itself, so the text is hidden from it and never said twice.",
  "A screen reader is not told as the value changes. A change that must be heard, such as the end of an upload, is said in a status of its own.",
];

export const ProgressRules = function ProgressRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the progress already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
