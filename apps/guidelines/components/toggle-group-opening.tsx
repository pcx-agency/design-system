import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx.agency/design-system/components/toggle-group";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { toggleGroupColors, toggleGroupLooks } from "./toggle-group-data";

const facts = [
  { term: "Parts", detail: "Two" },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(toggleGroupColors.length) },
  { term: "Looks", detail: inWords(toggleGroupLooks.length) },
  { term: "Choice", detail: "One or many" },
];

export const ToggleGroupOpening = function ToggleGroupOpening() {
  return (
    <Opening
      title="Toggle group"
      lead={
        <Fragment>
          Toggles that belong together, with{" "}
          <Highlight>one choice or many</Highlight>. The group sets the look for
          all of its items.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="Week, chosen">
          <ToggleGroup defaultValue={["week"]} aria-label="Range">
            <ToggleGroupItem value="day">Day</ToggleGroupItem>
            <ToggleGroupItem value="week">Week</ToggleGroupItem>
            <ToggleGroupItem value="month">Month</ToggleGroupItem>
          </ToggleGroup>
        </PartFigure>
      }
    />
  );
};
