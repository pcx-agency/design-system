import { ratioNumbers } from "./aspect-ratio-data";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the aspect ratio already follows, with the numbers read from its measures. The
// owner sets the rules.
export const AspectRatioRules = function AspectRatioRules() {
  const rules = [
    "The box holds its child at a ratio of width to height with the CSS property aspect-ratio, set on the element itself. No script measures anything.",
    "The ratio is a number above zero, such as the width over the height. A value that is no number above zero falls back to the wide ratio.",
    "The box needs a width and a height that nothing fixes. A class that sets its height, or a parent that stretches it, breaks the ratio.",
    "The box clips what is taller than itself, and its child fills it. A picture inside brings its own alt text, and its own object-cover where it must fill the box.",
    "The box has no role, takes no focus and answers to no key. What stands inside it is read as it would be outside.",
    `A ratio is written in digits, the width first, such as ${ratioNumbers("wide")} for the wide one. In code it is one number, the width over the height.`,
    "The sample project has no photographs, so a tint of one brand color with a line in that color stands for a picture. A gray box never does.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the aspect ratio already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
