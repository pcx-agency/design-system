import { Section } from "./section";
import { stepsForTrail } from "./trail-data";
import { ShownSteps } from "./trail-shown-steps";

// A trail in full: a link for each page above the current one, a slash between the steps, and
// the current page last.
export const StepsForTrail = function StepsForTrail() {
  return (
    <Section
      id="steps"
      title="Steps"
      isCentered
      text="Each step above the current page is a link. A slash stands between the steps, and the current page stands last, in the ink.">
      <ShownSteps steps={stepsForTrail} label="Team settings" />
    </Section>
  );
};
