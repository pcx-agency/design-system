import { drawerMeasures as measures } from "@pcx.agency/design-system/measures/drawer";

import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the drawer already follows, with the numbers read from its measures. The owner
// sets the rules.
// The share of the width of the window, counted in quarters and written in words.
const quarters = `${inWords(measures.width.share / 25).toLowerCase()} quarters`;

const rules = [
  "A drawer comes in from one edge, and a swipe toward that edge closes it: the bottom by default, or the top, the left or the right.",
  `At the top or the bottom, it is as wide as the window and never wider than ${measures.span} pixels, in the middle of its edge, so a wide window leaves no empty ground inside it.`,
  `At the top or the bottom, it is as tall as what it holds, never taller than the window less ${measures.room} pixels, and longer words scroll inside it.`,
  `At the left or the right, it is the full height, ${quarters} of the width of the window, and never wider than ${measures.width.most} pixels.`,
  `It has ${measures.padding} pixels of padding and ${measures.gap} pixels between its blocks. It is the solid ground on a flat scrim, with the strong line on every edge that faces the page, and a round corner at the two ends away from the window's edge.`,
  `At the top or the bottom, a handle stands at the edge that faces the page: a line ${measures.handle.width} pixels long and ${measures.handle.height} thick, in the strong line, hidden from screen readers.`,
  `Its actions stand at its foot, at least ${measures.footerRoom} pixels under the last block. The main action stands last and, on a phone, on top. A second action, such as Cancel or Close, stands before it in the ghost look of the ink.`,
  `It slides its own length in ${measures.slide} milliseconds, slowing to a stop with no bounce. After a swipe it goes on at the speed of the finger. With reduced motion it only appears, and still follows the finger.`,
  "It closes without a swipe too: Escape, a press on the scrim, and a `DrawerClose` in its footer. The drawer draws no close button of its own, so every drawer needs one. The page behind it doesn't scroll while it is open.",
  "The focus moves to the drawer itself when it opens, and returns to its trigger when it closes. Tab and Shift with Tab move through what it holds and never reach the page behind it. Enter or Space on the trigger opens it.",
  "A drawer needs a title: it is the name a screen reader says when the drawer opens. A drawer without one has no name.",
  "A closed drawer is not in the page. Nothing of it is drawn, read or reached.",
  "It follows the finger with no delay. Without snap points, it closes when the finger lets it go past half its length, or after a fast swipe. Otherwise it goes back to its place.",
  "A drawer that reaches the bottom of the window keeps its last line clear of the home bar of a phone, and one that reaches the top keeps its first line clear of the notch, on a page that draws under it.",
  "Snap points work for a drawer at the top or the bottom. A number up to one is a share of the window, and a larger number is a length in pixels.",
];

export const DrawerRules = function DrawerRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the drawer already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
