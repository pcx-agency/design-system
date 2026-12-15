import {
  deviceMeasures,
  underline as emphasis,
} from "@pcx.agency/design-system/devices";
import { layout } from "@pcx.agency/design-system/layout";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section } from "./section";

// The underline of emphasis, with the weight the layout tokens give it.
const underline = layout.lines.find((line) => line.key === emphasis.weight) ?? {
  pixels: 0,
};

// A dash is drawn for half of its measure and open for the other half.
const dash = layout.lines.find((line) => line.key === "dash")?.pixels ?? 0;
const half = inWords(dash / 2).toLowerCase();

// The rules of the devices, in words. The numbers come from the package.
const rules = [
  "A page is drawn with lines, points and flat fields. It has no gradient, no glow and no shadow.",
  "The hatch fills the margins of the frame and the empty bands between blocks. No text stands on it, as its lines would cut through the letters.",
  "A rule is a solid hairline between two blocks, from edge to edge. A dash divides the rows inside a block and draws the guides of a figure.",
  `Every dash has one rhythm: ${half} pixels drawn, then ${half} pixels open.`,
  `A point is a ring or a dot, ${deviceMeasures.point.size} pixels wide. A ring marks the place where two guides meet, and a dot marks a value.`,
  "A tick stands only on a line that measures. The grid lies under a figure or a diagram, and never under running text.",
  "Deep Tech Purple draws the frame, and Slate draws the quiet lines in content. Electric Blue marks what is active, Digital Pink marks emphasis, and Innovation Yellow is kept for points.",
  `A few words in the lead of a page take dashes in Digital Pink, or in the one brand color of the figure beside them, ${underline.pixels} pixels thick, close under the words. The words stay on one line.`,
];

export const DevicesRules = function DevicesRules() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
