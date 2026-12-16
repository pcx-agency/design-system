import { Switch } from "@pcx.agency/design-system/components/switch";
import { measuresForSwitch as measures } from "@pcx.agency/design-system/measures/switch";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { partColors } from "./part-colors";
import { projectStory } from "./project-story";
import { statesForSwitch } from "./switch-data";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(partColors.length) },
  { term: "Track", detail: `${measures.width} by ${measures.height}px` },
  { term: "States", detail: inWords(statesForSwitch.length) },
  { term: "Touch", detail: `${measures.touch}px` },
];

export const OpeningForSwitch = function OpeningForSwitch() {
  return (
    <Opening
      title="Switch"
      lead={
        <Fragment>
          A setting that is <Highlight>on or off at once</Highlight>, with no
          step to save it. It has no label of its own: a label or a field names
          it.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="On, enlarged" isTight>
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
