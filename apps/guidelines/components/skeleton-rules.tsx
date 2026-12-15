import { skeletonMeasures } from "@pcx.agency/design-system/measures/skeleton";

import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of the skeleton, in words.
const rules = [
  "A skeleton is never shown alone. It always stands in the place of something real that is on its way, and the caller takes it away when that thing arrives.",
  "A wait too short to notice shows nothing at all. A flash of fields is worse than none, so the caller shows the group only after a short moment.",
  "A skeleton has the size of what it stands for, so nothing jumps when the real thing arrives. It has no size of its own: its classes give it the height and the width.",
  `The field is the ink of the theme at ${skeletonMeasures.wash} percent, flat, with the round corner of a control. It is told from the ground in both themes, and no more, because it is never read.`,
  "A skeleton pulses slowly. With reduced motion it stands still.",
  "A skeleton takes no keys and no focus, because it holds nothing a person can use.",
  "A skeleton is hidden from a screen reader. The group around the fields says one word for all of them, once, and it says more where the caller gives it a `label`.",
  "The group is a status, not marked busy, so its word is never held back. It leaves the page when the real thing arrives.",
  "Content on its way is a Skeleton. An action on its way is a Button that waits, with a Spinner, and a page never shows a Spinner alone in the middle of an empty screen.",
];

export const SkeletonRules = function SkeletonRules() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
