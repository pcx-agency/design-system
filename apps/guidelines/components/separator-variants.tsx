import { Separator } from "@pcx-agency/design-system/components/separator";
import { Fragment } from "react";

import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { Section } from "./section";
import {
  separatorActions,
  separatorLooks,
  separatorProjects,
} from "./separator-data";
import { bordersBetween, cell, threeCells } from "./three-cells";

// Each look in both directions, one cell for each look, as two small pieces of the project
// tool. The horizontal one stands between the two projects of a list that fills the cell. The
// vertical one stands between the actions of a toolbar under it, and takes the height of that
// row. The name, the code and the words of the look follow, in the same place in every cell.
export const SeparatorVariants = function SeparatorVariants() {
  return (
    <Section
      id="variants"
      title="Variants"
      text={`${inWords(separatorLooks.length)} looks, each one horizontal and vertical. The parent sets the space around a separator.`}
      isFlush>
      <div className={`grow ${threeCells}`}>
        {separatorLooks.map((look, index) => (
          <article
            key={look.key}
            className={`${cell} ${bordersBetween[index] ?? ""}`}>
            <div>
              {separatorProjects.map((project, position) => (
                <Fragment key={project.name}>
                  {position > 0 && <Separator variant={look.key} />}
                  <div className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
                    <span className="min-w-0 text-body text-ink">
                      {project.name}
                    </span>
                    <span className="shrink-0 text-small text-muted-ink">
                      {project.due}
                    </span>
                  </div>
                </Fragment>
              ))}
            </div>
            <div className="mt-8 flex items-stretch gap-4 text-small font-semi-bold text-ink">
              {separatorActions.map((action, position) => (
                <Fragment key={action}>
                  {position > 0 && (
                    <Separator orientation="vertical" variant={look.key} />
                  )}
                  <p>{action}</p>
                </Fragment>
              ))}
            </div>
            <h3 className="mt-10 text-heading text-ink">{look.name}</h3>
            <div className="mt-1 flex">
              <CopyButton code={`variant="${look.key}"`} align="start" />
            </div>
            <p className="mt-4 text-small text-pretty text-muted-ink">
              {look.description}
            </p>
            <p className="mt-2 text-small text-muted-ink">Role: {look.role}</p>
          </article>
        ))}
      </div>
    </Section>
  );
};
