import { templates } from "@pcx-agency/design-system/cinematic";

import {
  templateGroups,
  templateShots,
  templateUses,
  titleOf,
} from "./cinematic-data";
import { CinematicStrip, ShotsInRows } from "./cinematic-figures";
import { inWords } from "./opening-facts";

// The ten cameras of the package, in two groups, each as a picture of real pages on the dark
// field of Deep Tech Purple, the default of the tool, with its name and when it serves.
export const CinematicTemplates = function CinematicTemplates() {
  return (
    <CinematicStrip
      id="templates"
      title="Templates"
      note={`${inWords(templates.length)} cameras`}>
      {templateGroups.map((group) => (
        <div key={group.key} className="rule">
          <div className="flex h-14 items-center justify-between gap-4 px-frame-padding">
            <h3 className="label text-ink">{group.name}</h3>
            <p className="label">{inWords(group.templates.length)}</p>
          </div>
          <ShotsInRows
            figures={group.templates.map((name) => ({
              key: name,
              shot: templateShots[name],
              name: titleOf(name),
              text: templateUses[name],
            }))}
          />
        </div>
      ))}
    </CinematicStrip>
  );
};
