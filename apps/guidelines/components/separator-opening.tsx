import { Separator } from "@pcx-agency/design-system/components/separator";
import { separatorMeasures as measures } from "@pcx-agency/design-system/measures/separator";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { separatorLooks } from "./separator-data";

const facts = [
  {
    term: "Weight",
    detail: `${inWords(measures.line)} ${measures.line === 1 ? "pixel" : "pixels"}`,
  },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Looks", detail: inWords(separatorLooks.length) },
  { term: "Directions", detail: inWords(measures.directions) },
  { term: "Dash", detail: `${inWords(measures.dash / 2)} pixels` },
];

// The pages of the project that wait for a review, under the head of the figure.
const pages = [
  { name: "Home", state: "Ready" },
  { name: "Pricing", state: "In review" },
];

// The figure is a small piece of the project tool: a head, then a strong separator under it and
// a quiet one between the two pages of the list, so both weights read in one place.
export const SeparatorOpening = function SeparatorOpening() {
  return (
    <Opening
      title="Separator"
      lead={
        <Fragment>
          A hairline between two things, solid or dashed. It starts from ShadCN,
          and takes its colors and its weight from{" "}
          <Highlight>the tokens</Highlight>.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The separator on its guides">
          <div className="w-72 max-w-full">
            <p className="text-sub-heading text-ink">
              {projectStory.name.value}
            </p>
            <p className="mt-1 text-small text-muted-ink">
              Two pages wait for a review this week.
            </p>
            <Separator variant="strong" className="mt-4" />
            {pages.map((page, index) => (
              <Fragment key={page.name}>
                {index > 0 && <Separator />}
                <div className="flex items-baseline justify-between gap-4 py-3 last:pb-0">
                  <span className="text-body text-ink">{page.name}</span>
                  <span className="text-small text-muted-ink">
                    {page.state}
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        </PartFigure>
      }
    />
  );
};
