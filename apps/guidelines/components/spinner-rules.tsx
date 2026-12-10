import { spinnerMeasures as measures } from "@pcx-agency/design-system/measures/spinner";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The share of the circle that an arc of so many degrees draws, in words.
const circleShares: Record<number, string> = {
  180: "half",
  120: "a third",
  90: "a quarter",
};

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the spinner already follows. The owner sets the rules.
export const SpinnerRules = function SpinnerRules() {
  const { size, turn, arc } = measures;
  const rules = [
    `The spinner is the design system's own drawing: a full ring of ${size} pixels as a quiet track, and a strong arc of ${circleShares[arc] ?? `${arc} degrees`} of the circle that turns on it. Both are one heavy line with round ends.`,
    "It takes the color of the words around it, and its size from a size class of the caller. Inside a Button, it takes the size of the icons of that Button.",
    "A Button that waits for its answer keeps its color and the focus and takes no press, with the spinner before its word. The word changes too, so nothing is said by the ring alone.",
    `The spinner turns once in ${turn} milliseconds, smoothly. With reduced motion it does not turn: the arc stands still at the top, and its strength rises and falls slowly.`,
    "The spinner takes no focus and answers to no key. The keys belong to the control it stands in, such as the button that saves.",
    'A screen reader hears it as a status named "Loading". Beside words that already say what is under way, such as "Saving", its `label` is empty and a screen reader passes it by.',
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the spinner already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
