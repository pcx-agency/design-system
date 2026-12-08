import { Section } from "./section";
import { leftOutForTrail } from "./trail-data";
import { ShownSteps } from "./trail-shown-steps";

// A trail with its middle steps left out. The caller decides which steps go: the first step and
// the current page stay. The part draws the ellipsis, with an unseen name for a screen reader.
export const LeftOutForTrail = function LeftOutForTrail() {
  return (
    <Section
      id="left-out"
      title="Left out"
      isCentered
      text="Steps left out of a long trail stand for three dots. The caller chooses them, and the first step and the current page always stay.">
      <ShownSteps steps={leftOutForTrail} label="Team settings, shortened" />
    </Section>
  );
};
