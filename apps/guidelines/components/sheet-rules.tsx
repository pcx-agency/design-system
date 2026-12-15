import { sheetMeasures as measures } from "@pcx.agency/design-system/measures/sheet";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the sheet already follows, with the numbers read from its measures. The owner
// sets the rules.
// The share of the width of the window, counted in quarters and written in words.
const quarters = `${inWords(measures.width.share / 25).toLowerCase()} quarters`;

const rules = [
  "A full menu of a website on a phone belongs in a sheet, as real links in a navigation with a name.",
  `At the left or the right, the sheet is the full height of the window, ${quarters} of its width, and never wider than ${measures.width.most} pixels.`,
  `At the top or the bottom, it is as wide as the window and never wider than ${measures.span} pixels, in the middle of its edge, so a wide window leaves no empty ground inside it.`,
  `At the top or the bottom, it is as tall as what it holds, never taller than the window less ${measures.room} pixels, and longer words scroll inside it.`,
  `It has ${measures.padding} pixels of padding and ${measures.gap} pixels between its blocks. It is the solid ground on a flat scrim, with the strong line on every edge that faces the page, and a round corner at the two ends away from the window's edge.`,
  `The actions stand at its foot, at least ${measures.footerRoom} pixels under the last block. The main action stands last and, on a phone, on top. A second action, such as Cancel or Close, stands before it in the ghost look of the ink.`,
  `It fades and moves ${measures.travel} pixels from its edge in ${measures.motion} milliseconds. With reduced motion it only appears.`,
  "A press on the scrim closes the sheet, and the page behind it doesn't scroll while it is open.",
  "The focus moves into the sheet when it opens, and returns to its trigger when it closes. On a touch screen it moves to the sheet itself, so the keyboard doesn't rise.",
  "Escape closes it. Tab and Shift with Tab move through what the sheet holds and wrap around, never to the page behind it. Enter or Space on the trigger opens it.",
  "A sheet needs a title: it is the name a screen reader says when the sheet opens. A sheet without one has no name.",
  `A close button stands in the corner, named by \`closeLabel\`, which is "Close" by default. The head keeps ${measures.closeClearance} pixels clear at its end, so a long name never runs under it.`,
  "A closed sheet is not in the page. Nothing of it is drawn, read or reached.",
  "A sheet that reaches the bottom of the window keeps its last line clear of the home bar of a phone, and one that reaches the top keeps its first line clear of the notch, on a page that draws under it.",
];

export const SheetRules = function SheetRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the sheet already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
