import { portrait } from "@pcx.agency/design-system/cinematic";

import { RuleList } from "./rule-list";
import { Section } from "./section";

// The rules of a scene, in words. The size comes from the measures of the package.
const rules = [
  "A scene shows real pages of a website, captured, set in space and seen through a camera.",
  `Every scene is a portrait image of ${String(portrait.width)} by ${String(portrait.height)} pixels, for a post.`,
  "A scene stands in one family of the brand. Every part of it takes a step of that family.",
  "The mark is never a background.",
  "A page that faces the camera is cut between two words at the side of the image, and between two lines at its foot.",
  "A scene has no gradient, no glow and no shadow. The shape a screen throws is a flat field.",
  "Only the focus look blurs, and only the far side and the near side of the scene.",
];

export const CinematicRules = function CinematicRules() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
