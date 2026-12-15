import { Button } from "@pcx.agency/design-system/components/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@pcx.agency/design-system/components/button-group";
import { IconChevron } from "@pcx.agency/design-system/components/icons";
import { buttonGroupMeasures } from "@pcx.agency/design-system/measures/button-group";

import { buttonGroupSizes } from "./button-group-data";
import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";

const facts = [
  { term: "Parts", detail: inWords(buttonGroupMeasures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Directions", detail: inWords(buttonGroupMeasures.directions) },
  { term: "Sizes", detail: inWords(buttonGroupSizes.length) },
  {
    term: "Between groups",
    detail: `${buttonGroupMeasures.gapBetweenGroups}px`,
  },
];

export const ButtonGroupOpening = function ButtonGroupOpening() {
  return (
    <Opening
      title="Button group"
      lead="Buttons that belong together, joined into one shape. The corners between neighbors are square, and the line between them is drawn once."
      facts={facts}
      figure={
        <PartFigure caption="The button group on its guides">
          {/* Two items, so the large group fits the stage of a phone too. */}
          <ButtonGroup aria-label={projectStory.send}>
            <Button size="large">{projectStory.send}</Button>
            <ButtonGroupSeparator />
            <Button size="icon-large" aria-label="More ways to save">
              <IconChevron className="rotate-90" />
            </Button>
          </ButtonGroup>
        </PartFigure>
      }
    />
  );
};
