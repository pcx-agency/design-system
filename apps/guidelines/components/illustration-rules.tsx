import { lineWeights } from "@pcx.agency/design-system/illustration";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// Only rules the drawings of the package already follow, and its tests hold. The owner set the
// direction of one platform, one subject and one brand color on 2026-12-11. The owner sets the
// rules.
const [thin, strong] = lineWeights;

const rules = [
  "An illustration opens a section. It is used rarely, and never as decoration between words.",
  "Every illustration stands on the one platform, at the same size and place, so they read as a family.",
  "It shows one subject, true to the real thing, large and in the middle of the platform.",
  "It takes one brand color and never a second one. The faces of the subject are the tones of paper.",
  `Every edge runs on the isometric grid, and every curve is an arc of a circle on it. Lines are ${String(thin)} or ${String(strong)} pixels.`,
  "A drawing has no background, no gradient, no glow, no shadow, no transparency and no words.",
];

export const IllustrationRules = function IllustrationRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the illustration already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
