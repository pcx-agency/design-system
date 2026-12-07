import { Separator } from "@pcx-agency/design-system/components/separator";
import { separatorMeasures as measures } from "@pcx-agency/design-system/measures/separator";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { separatorLooks } from "./separator-data";

const facts = [
  { term: "Weight", detail: `${measures.line} pixel` },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Looks", detail: inWords(separatorLooks.length) },
  { term: "Directions", detail: inWords(measures.directions) },
  { term: "Dash", detail: `${measures.dash} pixels` },
];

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
          <div className="flex w-56 flex-col gap-4 text-ink">
            <p className="text-sub-heading">Save changes</p>
            <Separator variant="strong" />
            <p className="text-sub-heading">Share a link</p>
          </div>
        </PartFigure>
      }
    />
  );
};
