import { sliderMeasures } from "@pcx-agency/design-system/measures/slider";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the slider already follows. The owner sets the rules.
const rules = [
  `The track is ${sliderMeasures.track.thickness} pixels thick, a pill. Its empty part is the quiet line of the system, and the filled part reaches ${inWords(sliderMeasures.track.contrast).toLowerCase()} to one against it, in every color and both themes.`,
  `An ink that stays the same in every theme draws the empty part from itself, at ${sliderMeasures.track.share} percent, so it stays quiet on the field the ink is made for.`,
  "The line of the thumb and the filled part are the ink of the color, so they are found on any ground. The thumb holds the fill of the color. The default color is Electric Blue.",
  `The thumb is a circle of ${sliderMeasures.thumb} pixels with a hairline in the ink of its color. It has no shadow, and it never grows.`,
  "Under the pointer and while it is dragged, the thumb takes the strong fill.",
  "An error is set with aria-invalid on the slider, and it reaches every thumb. The filled part and the thumb then take the error color. The empty part stays the quiet line, so the value still reads against it. A mark and words say it too.",
  "A slider has as many thumbs as its value holds: one for a number, two for a range.",
  "Every thumb needs a name: the label of its Field, or accessibleNames outside one.",
  "A value a person changes is read out beside the slider, in text.",
  "The focus outline is the strong line, in the focus color, around the thumb.",
  `On a touch screen, a thumb takes a press within ${sliderMeasures.touch} pixels each way.`,
  "A disabled slider is at half opacity and takes no press.",
];

export const SliderRules = function SliderRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the slider already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
