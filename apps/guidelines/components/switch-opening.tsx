import { Switch } from "@pcx-agency/design-system/components/switch";
import { measuresForSwitch as measures } from "@pcx-agency/design-system/measures/switch";

import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { colorsForSwitch, statesForSwitch } from "./switch-data";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(colorsForSwitch.length) },
  { term: "Track", detail: `${measures.width} by ${measures.height}` },
  { term: "States", detail: inWords(statesForSwitch.length) },
  { term: "Touch", detail: `${measures.touch} pixels` },
];

export const OpeningForSwitch = function OpeningForSwitch() {
  return (
    <Opening
      title="Switch"
      lead="A setting that is on or off at once, with no step to save it. It has no label of its own: a label or a field names it."
      facts={facts}
      figure={
        <PartFigure caption="The switch on its guides, enlarged" isTight>
          <span className="grid h-24 w-40 place-items-center">
            <Switch
              className="scale-300"
              defaultChecked
              aria-label={projectStory.settings[0].label}
            />
          </span>
        </PartFigure>
      }
    />
  );
};
