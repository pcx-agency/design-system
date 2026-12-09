import { Separator } from "@pcx-agency/design-system/components/separator";
import { Fragment } from "react";

import { inWords } from "./opening-facts";
import { Row } from "./row";
import { Section } from "./section";
import {
  separatorActions,
  separatorLooks,
  separatorProjects,
} from "./separator-data";

// Each look in both directions, one row for each look, as two small pieces of the project
// tool in the middle of the width of the block. The horizontal one stands between the projects
// of a list. The vertical one stands between the actions of a toolbar under it, and takes the
// height of that row. The name, the words and the role of the look stand under the two, with
// its code at the end, as on every list of looks.
export const SeparatorVariants = function SeparatorVariants() {
  return (
    <Section
      id="variants"
      title="Variants"
      text={`${inWords(separatorLooks.length)} looks, each one horizontal and vertical. The parent sets the space around a separator.`}>
      <ul className="dash-between">
        {separatorLooks.map((look) => (
          <Row
            key={look.key}
            width="full"
            name={look.name}
            description={look.description}
            code={`variant="${look.key}"`}
            belowDescription={
              <p className="mt-2 text-small text-muted-ink">
                Role: {look.role}
              </p>
            }>
            <div className="w-full max-w-xl">
              {separatorProjects.map((project, position) => (
                <Fragment key={project.name}>
                  {position > 0 && <Separator variant={look.key} />}
                  <div className="flex items-baseline justify-between gap-6 py-4">
                    <span className="min-w-0 text-body text-ink">
                      {project.name}
                    </span>
                    <span className="shrink-0 text-small text-muted-ink">
                      {project.due}
                    </span>
                  </div>
                </Fragment>
              ))}
              <div className="mt-6 flex items-stretch gap-5 text-small font-semi-bold text-ink">
                {separatorActions.map((action, position) => (
                  <Fragment key={action}>
                    {position > 0 && (
                      <Separator orientation="vertical" variant={look.key} />
                    )}
                    <p>{action}</p>
                  </Fragment>
                ))}
              </div>
            </div>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
