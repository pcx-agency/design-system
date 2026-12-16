import { MultiLineInput } from "@pcx.agency/design-system/components/multi-line-input";
import { multiLineInputMeasures } from "@pcx.agency/design-system/measures/multi-line-input";
import { Fragment } from "react";

import { multiLineInputStatuses } from "./multi-line-input-data";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  {
    term: "Least height",
    detail: `${multiLineInputMeasures.startingHeight}px`,
  },
  { term: "Statuses", detail: inWords(multiLineInputStatuses.length) },
  { term: "Look", detail: "The input’s" },
  { term: "Grows", detail: "With its text" },
];

export const MultiLineInputOpening = function MultiLineInputOpening() {
  return (
    <Opening
      title="Multi-line input"
      lead={
        <Fragment>
          A field for <Highlight>more than one line</Highlight> of text. It has
          the look of the input, starts at a few lines and grows with what a
          person writes.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="An empty brief, ready to grow">
          <div className="w-64 max-phone:w-52">
            <MultiLineInput
              aria-label={projectStory.brief.label}
              placeholder={projectStory.brief.placeholder}
            />
          </div>
        </PartFigure>
      }
    />
  );
};
