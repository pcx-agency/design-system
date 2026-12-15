import { Badge } from "@pcx.agency/design-system/components/badge";
import { Separator } from "@pcx.agency/design-system/components/separator";
import { Fragment } from "react";

import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { ScreenHead } from "./screen";
import { Section } from "./section";
import { separatorSteps } from "./separator-data";

// The launch checklist of a project: a head, then the steps with a hairline between them only,
// none above the first and none below the last. Each step has its name, who does it and when
// under it, and its state at the end. The rows take the full width of their cell, so the badges
// stand on its right edge. The padding of a row sets the space around the line.
export const SeparatorInUse = function SeparatorInUse() {
  return (
    <Section
      id="in-use"
      title="In use"
      text="The launch checklist of a project. A separator stands between the steps only, never above the first or below the last.">
      <ScreenHead
        title="Launch checklist"
        text={`What the team does before the ${projectStory.name.value} goes live.`}>
        <span className="shrink-0 label whitespace-nowrap">
          {inWords(separatorSteps.length)} steps
        </span>
      </ScreenHead>
      <div>
        {separatorSteps.map((step, index) => (
          <Fragment key={step.name}>
            {index > 0 && <Separator />}
            <div className="flex items-center justify-between gap-4 py-4">
              <div className="min-w-0">
                <p className="text-body text-ink">{step.name}</p>
                <p className="mt-1 text-small text-muted-ink">{step.detail}</p>
              </div>
              <Badge point>{step.state}</Badge>
            </div>
          </Fragment>
        ))}
      </div>
    </Section>
  );
};
