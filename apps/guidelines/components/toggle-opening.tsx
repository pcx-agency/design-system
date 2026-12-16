import { Toggle } from "@pcx.agency/design-system/components/toggle";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { toggleColors, toggleLooks, toggleSizes } from "./toggle-data";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(toggleColors.length) },
  { term: "Looks", detail: inWords(toggleLooks.length) },
  { term: "Sizes", detail: inWords(toggleSizes.length) },
  { term: "States", detail: "Five" },
];

export const ToggleOpening = function ToggleOpening() {
  return (
    <Opening
      title="Toggle"
      lead={
        <Fragment>
          A button with <Highlight>two states, on and off</Highlight>. It stands
          at the height of a button, and when it is on it shows its fill.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="A toggle that is on">
          <Toggle size="large" defaultPressed>
            Show grid
          </Toggle>
        </PartFigure>
      }
    />
  );
};
