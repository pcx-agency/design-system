import { avatarMeasures as measures } from "@pcx-agency/design-system/measures/avatar";

import { avatarColors } from "./avatar-data";
import { inWords } from "./opening-facts";
import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

const { heights, letter, point, cutout, overlap } = measures;

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the avatar already follows. The owner sets the rules.
const rules = [
  `The heights are the heights of the Button: ${heights.small}, ${heights.default} and ${heights.large} pixels, and an avatar is as wide as it is tall.`,
  `A circle is the pill, and a square is the corner of a control. A hairline stands around the field: in the ink of a brand color where the avatar takes one, and in the quiet line otherwise.`,
  `An avatar shows one letter, the first of the name, never two. The caller writes it as a capital. It has the field to itself, so it stands large, at the semi-bold weight: ${letter.small}, ${letter.default} and ${letter.large} pixels, a little under half the height of the avatar.`,
  `The default color is the ink of the theme, because a person is not an action. The letter reaches AA on its field in both themes, in all ${inWords(avatarColors.length).toLowerCase()} colors.`,
  "An avatar has no ring, no blend mode, no shadow and no gradient, in any size or color.",
  `The point of an avatar is ${point.small} pixels, and ${point.large} at the large size, in the ink of its color, with a line of ${cutout} pixels in the color of the ground.`,
  `A group overlaps its avatars by ${overlap} pixels, and a line of ${cutout} pixels in the color of the ground cuts each one from the one under it. The group has a name, and so has its count.`,
  "A picture loads off-screen and stands in only once it has loaded. Until then, and where it fails, the letter stands in its place.",
  "An avatar takes no key and no focus. Where a press is needed, it stands inside a link or a button, which brings the focus outline and the touch target.",
  "A screen reader never reaches the point, so the name of the avatar or the words beside it say its fact.",
  "With a name, an avatar is a picture with that name, and the letter is hidden from a screen reader. Without a name, the whole avatar is hidden, because the name stands beside it in words.",
];

export const AvatarRules = function AvatarRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the avatar already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
