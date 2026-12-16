import { Button } from "@pcx.agency/design-system/components/button";
import { Fragment } from "react";

import { buttonColors, buttonLooks, buttonSizes } from "./button-data";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const heights = buttonSizes.map((size) => size.height);

const facts = [
  { term: "Parts", detail: "One" },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  {
    term: "Heights",
    detail: `${Math.min(...heights)} to ${Math.max(...heights)}px`,
  },
  { term: "Colors", detail: inWords(buttonColors.length) },
  { term: "Sizes", detail: inWords(buttonSizes.length) },
];

export const ButtonOpening = function ButtonOpening() {
  return (
    <Opening
      title="Button"
      lead={
        <Fragment>
          An action, in {inWords(buttonLooks.length).toLowerCase()} looks and{" "}
          <Highlight>
            {inWords(buttonColors.length).toLowerCase()} colors
          </Highlight>
          .
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The default look, at the large size">
          <Button size="large">Start a project</Button>
        </PartFigure>
      }
    />
  );
};
