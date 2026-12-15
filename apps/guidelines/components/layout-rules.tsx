import { layout } from "@pcx.agency/design-system/layout";
import { drawerMeasures } from "@pcx.agency/design-system/measures/drawer";
import { keyMeasures } from "@pcx.agency/design-system/measures/key";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The strong line, read from its token, for the lines that are more than a hairline.
const strong = layout.lines.find((line) => line.key === "strong")?.pixels;

// Only rules the pages of these guidelines already follow. The owner sets the rules.
const rules = [
  `Every step of the space scale is a multiple of ${inWords(layout.unit).toLowerCase()} pixels. The room inside a small control can fall between two steps, as the ${keyMeasures.padding} pixels between the edge of a Key and its sign.`,
  `A page stands in one frame, at most ${layout.frame.width} pixels wide.`,
  "Blocks meet at a hairline, with no gap between them.",
  "A divider stands between the items of a list, never above the first or below the last.",
  "Small text keeps room between itself and the lines and dots around it.",
  `Every line of the frame and every divider is a hairline. The focus outline, the ring of a point and the mark of what is current are ${strong} pixels, and a handle to drag is ${drawerMeasures.handle.height} pixels thick.`,
  "A corner inside another takes the radius of the outer one, less the room between the two.",
];

export const LayoutRules = function LayoutRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the pages of these guidelines already follow."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
