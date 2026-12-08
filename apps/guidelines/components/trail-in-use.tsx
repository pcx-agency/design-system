import { Button } from "@pcx-agency/design-system/components/button";

import { ScreenHead } from "./screen";
import { Section } from "./section";
import { stepsForTrail, teamForTrail } from "./trail-data";
import { ShownSteps } from "./trail-shown-steps";

// The name of the page, which repeats the last step of the trail.
const current = stepsForTrail.at(-1)?.name ?? "";

// The top of the team page of a project in the sample tool: the trail first, so a person sees
// where they are and can go back up, then the head of the page with its action, then the
// people of the team in lines, each with the last time they were in the project and their role.
export const InUseForTrail = function InUseForTrail() {
  return (
    <Section
      id="in-use"
      title="In use"
      text="The trail stands at the top of a screen, above the name of the page, which repeats its last step.">
      {/* The screen is one block across the body: the trail starts on the line of the name of
          the page, and the list under them reaches the end of the block. */}
      <div>
        <div className="mb-6">
          <ShownSteps steps={stepsForTrail} label="Team settings, in use" />
        </div>
        <ScreenHead title={current} text={teamForTrail.line}>
          <Button size="small">{teamForTrail.action}</Button>
        </ScreenHead>
        <ul className="dash-between dash-top">
          {teamForTrail.people.map((person) => (
            <li
              key={person.name}
              className="flex items-center justify-between gap-4 py-4">
              <span className="grid gap-1">
                <span className="text-body text-ink">{person.name}</span>
                <span className="text-small text-muted-ink">{person.seen}</span>
              </span>
              <span className="text-small text-muted-ink">{person.role}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};
