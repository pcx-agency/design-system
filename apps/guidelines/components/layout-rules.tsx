import { layout } from "@pcx.agency/design-system/layout";
import { drawerMeasures } from "@pcx.agency/design-system/measures/drawer";
import { keyMeasures } from "@pcx.agency/design-system/measures/key";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section } from "./section";

// The strong line, read from its token, for the lines that are more than a hairline.
const strong = layout.lines.find((line) => line.key === "strong")?.pixels;

// The rules of the layout, in words. The numbers come from the package.
const rules = [
  `Every step of the space scale is a multiple of ${inWords(layout.unit).toLowerCase()} pixels. The room inside a small control can fall between two steps, as the ${keyMeasures.padding} pixels between the edge of a Key and its sign.`,
  `A page stands in one frame, at most ${layout.frame.width} pixels wide.`,
  "Blocks meet at a hairline, with no gap between them, so the page reads as one sheet and its edges line up.",
  "A divider stands between the items of a list, never above the first or below the last, where the edge of the block already draws a line.",
  `Small text stands at least ${String(layout.unit)} pixels, one unit of space, from any line or dot around it, so no letter touches a line.`,
  `Every line of the frame and every divider is a hairline. The focus outline, the ring of a point and the mark of what is current are ${strong} pixels, and a handle to drag is ${drawerMeasures.handle.height} pixels thick.`,
  "A corner inside another takes the radius of the outer one, less the room between the two, so the two curves run side by side.",
];

export const LayoutRules = function LayoutRules() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
