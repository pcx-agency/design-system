import {
  deviceMeasures,
  underline as emphasis,
} from "@pcx-agency/design-system/devices";
import { layout } from "@pcx-agency/design-system/layout";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The underline of emphasis, with the weight the layout tokens give it.
const underline = layout.lines.find((line) => line.key === emphasis.weight) ?? {
  pixels: 0,
};

// A dash is drawn for half of its measure and open for the other half.
const dash = layout.lines.find((line) => line.key === "dash")?.pixels ?? 0;
const half = inWords(dash / 2).toLowerCase();

// Only rules the pages of these guidelines already follow. The owner set the rule of each
// device and the roles of the line colors on 2026-12-05. The owner sets the rules.
const rules = [
  "A page is drawn with lines, points and flat fields. It has no gradient, no glow and no shadow.",
  "The hatch fills the margins of the frame and the empty bands between blocks. No text stands on it.",
  "A rule is a solid hairline between two blocks, from edge to edge. A dash divides the rows inside a block and draws the guides of a figure.",
  `Every dash has one rhythm: ${half} pixels drawn, then ${half} pixels open.`,
  `A point is a ring or a dot, ${deviceMeasures.point.size} pixels wide. A ring marks the place where two guides meet, and a dot marks a value.`,
  "A tick stands only on a line that measures. The grid lies under a figure or a diagram, and never under running text.",
  "Deep Tech Purple draws the frame, and Slate draws the quiet lines in content. Electric Blue marks what is active, Digital Pink marks emphasis, and Innovation Yellow is kept for points. These are general rules, and they can be broken sometimes.",
  `A few words of emphasis take dashes in Digital Pink, ${underline.pixels} pixels thick, close under the words. The words stay on one line.`,
];

export const DevicesRules = function DevicesRules() {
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
