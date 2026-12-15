import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx.agency/design-system/components/toggle-group";
import { toggleGroupMeasures as measures } from "@pcx.agency/design-system/measures/toggle-group";

import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { toggleGroupColors, toggleGroupLooks } from "./toggle-group-data";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(toggleGroupColors.length) },
  { term: "Looks", detail: inWords(toggleGroupLooks.length) },
  { term: "Height", detail: `${measures.height}px` },
  { term: "Choice", detail: "One or many" },
];

export const ToggleGroupOpening = function ToggleGroupOpening() {
  return (
    <Opening
      title="Toggle group"
      lead="Toggles that belong together, with one choice or many. The group sets the look for all of its items."
      facts={facts}
      figure={
        <PartFigure caption="The toggle group on its guides">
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
