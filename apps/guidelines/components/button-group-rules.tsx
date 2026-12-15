import { buttonGroupMeasures } from "@pcx.agency/design-system/measures/button-group";

import { RuleList } from "./rule-list";
import { Section } from "./section";

const { heights, gapBetweenGroups, separatorStrength, touch } =
  buttonGroupMeasures;
const heightList = Object.values(heights);

// The rules of the button group, in words.
const rules = [
  "A group joins a Button of any look, and also an Input or the trigger of a Select beside a Button.",
  `A group has the heights of its buttons: ${heightList.slice(0, -1).join(", ")} and ${heightList.at(-1)} pixels. It sets none of its own.`,
  "The corners between neighbors are square, so the group reads as one shape. The outer corners keep the corner of a control.",
  "The line between two neighbors is drawn once. The later item gives up its line on the joined side, so two lines never stand side by side.",
  `A separator stands between two filled buttons. Its line is the letters of their fill, at ${separatorStrength} percent.`,
  `A group inside a group stands apart from its neighbors by ${gapBetweenGroups} pixels, and each one joins its own items.`,
  "A button that has the focus stands above its neighbors, so its outline is whole. A button that is pressed stays in place, so it never breaks the joined line.",
  "An Input or the trigger of a Select that has the focus gives its outline to the whole group, so the outline never covers only a part of the joined shape.",
  "A group is named by an `aria-label` that says what its buttons are for, because a screen reader says that name as the focus enters the group.",
  `On a touch screen a joined button keeps its own width as its target in a row, so it never takes a press meant for its neighbor, and its target is still ${touch} pixels high. In a column it keeps its own height as its target, and its target is still ${touch} pixels wide.`,
];

export const ButtonGroupRules = function ButtonGroupRules() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
