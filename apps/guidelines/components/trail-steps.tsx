import { Row } from "./row";
import { Section } from "./section";
import { leftOutForTrail, stepsForTrail } from "./trail-data";
import { ShownSteps } from "./trail-shown-steps";

// A trail in full, then with its middle steps left out, one row each. In full, every page above
// the current one is a link, with a slash between the steps, and the current page stands last.
// Left out, the caller decides which steps go: the first step and the current page stay, and the
// part draws the ellipsis, with an unseen name for a screen reader.
export const StepsForTrail = function StepsForTrail() {
  return (
    <Section
      id="steps"
      title="Steps"
      text="A trail is a link for each step above the current page, with a slash between them. A long trail leaves its middle steps out.">
      <ul className="dash-between">
        <Row
          width="panel"
          name="Links"
          description="Each step above the current page is a link. A slash stands between the steps, and the current page stands last, in the ink."
          code="AnchorForTrail">
          <ShownSteps steps={stepsForTrail} label="Team settings" />
        </Row>
        <Row
          width="panel"
          name="Left out"
          description="Steps left out of a long trail stand for three dots. The caller chooses them, and the first step and the current page always stay."
          code="EllipsisForTrail">
          <ShownSteps
            steps={leftOutForTrail}
            label="Team settings, shortened"
          />
        </Row>
      </ul>
    </Section>
  );
};
