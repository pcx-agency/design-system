import { templates } from "@pcx.agency/design-system/cinematic";

import {
  templateGroups,
  templateShots,
  templateUses,
  titleOf,
} from "./cinematic-data";
import { ShotsInRows } from "./cinematic-figures";
import { inWords } from "./opening-facts";
import { StripHead, StripSection } from "./section";

// The ten cameras of the package, in two groups, each as a picture of real pages on the dark
// field of Deep Tech Purple, the default of the tool, with its name and when it serves.
export const CinematicTemplates = function CinematicTemplates() {
  return (
    <StripSection
      id="templates"
      title="Templates"
      note={`${inWords(templates.length)} cameras`}>
      {templateGroups.map((group) => (
        <div key={group.key} className="rule">
          <StripHead
            level={3}
            title={group.name}
            note={inWords(group.templates.length)}
          />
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
    </StripSection>
  );
};
