import { portrait } from "@pcx-agency/design-system/cinematic";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the scenes of the package already follow, and its tests hold. The shots tool of the
// studio keeps its own copy of this data until the package is published, which the last rule
// says. The owner sets the rules.
const rules = [
  "A scene shows real pages of a website, captured, set in space and seen through a camera.",
  "A scene is made with the shots tool of the studio, as every picture on this page is.",
  `Every scene is a portrait image of ${String(portrait.width)} by ${String(portrait.height)} pixels, for a post.`,
  "A scene stands in one family of the brand. Every part of it takes a step of that family.",
  "The mark is never a background. No background shows the mark of the brand.",
  "A page that faces the camera is cut between two words at the side of the image, and between two lines at its foot.",
  "A scene has no gradient, no glow and no shadow. The shape a screen throws is a flat field.",
  "Only the focus look blurs, and only the far side and the near side of the scene.",
  "The studio tool keeps its own copy of this data until the package is published.",
];

export const CinematicRules = function CinematicRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the scene already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
