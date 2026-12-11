import { existsSync } from "node:fs";
import { join } from "node:path";

import { motionAddress, motionIcons, motionRules } from "./iconography-data";
import { IconographyMotionCase } from "./iconography-motion-case";
import { RuleList } from "./rule-list";
import { Section } from "./section";

// Whether every file of the motion icons is in the folder of the website. The files stay out of
// the repository, so a checkout without them, such as the checks of GitHub, finds none.
const hasEveryFile = function hasEveryFile() {
  return motionIcons.every((icon) =>
    existsSync(join(process.cwd(), "public", motionAddress(icon.key))),
  );
};

// The icons that move for a moment. When every file is there, the six play live in a case of
// their own; without them the section holds the rules in words alone, with no broken figure.
export const IconographyMotion = function IconographyMotion() {
  const isShown = hasEveryFile();
  return (
    <Section
      id="motion"
      title="Motion"
      text="A few icons move once, to mark a moment. They come from Iconly, and follow the size and the color of every icon.">
      {isShown ? (
        <ul className="mb-12 dash-between">
          <IconographyMotionCase />
        </ul>
      ) : null}
      <RuleList rules={motionRules} />
    </Section>
  );
};
