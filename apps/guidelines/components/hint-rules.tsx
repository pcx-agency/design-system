import { hintMeasures as measures } from "@pcx.agency/design-system/measures/hint";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the hint already follows, with the numbers read from its measures. The owner
// sets the rules.
const rules = [
  "A hint is for a pointer or a keyboard. It never shows on a touch screen, and a screen reader does not read it.",
  `The hint is a flat field in the ink, with the ground as its letters, in the small style. It has no arrow and no line. The letters reach a contrast of ${inWords(measures.contrast).toLowerCase()} to one on the field, in both themes.`,
  `It is ${measures.height} pixels tall for one line, at most ${measures.width} pixels wide, and its words wrap past that. It holds a few words.`,
  `It sits ${measures.offset} pixels from its trigger and ${measures.windowRoom} pixels inside the window. With no room on its side, it opens on the other one.`,
  `It fades and moves ${measures.move} pixels from its trigger in ${measures.motion} milliseconds. With reduced motion it only appears.`,
  `The pointer must rest ${measures.delay} milliseconds on the trigger before it opens. After one hint has shown, another opens at once if it comes within ${measures.group} milliseconds. It closes with no delay.`,
  "A pointer can move onto the hint without closing it, so its words can be read and selected.",
  "The keyboard focus on the trigger opens it, and Escape closes it. A press on the trigger closes it too.",
  "A Button with only an icon still needs its own `aria-label`, and the hint repeats it. Nothing a person must know stands only in a hint.",
  "A closed hint is not in the page. Nothing of it is drawn, read or reached.",
];

export const HintRules = function HintRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the hint already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
