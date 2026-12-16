import {
  templateOrder,
  templateShots,
  templateUses,
  titleOf,
} from "./cinematic-data";
import { ShotsInRows } from "./cinematic-figures";
import { WideSection } from "./section";

// The ten cameras of the package, the ones with one page first, each as a picture of real pages
// with its name and when it serves.
export const CinematicTemplates = function CinematicTemplates() {
  return (
    <WideSection id="templates" title="Templates">
      <ShotsInRows
        figures={templateOrder.map((name) => ({
          key: name,
          shot: templateShots[name],
          name: titleOf(name),
          text: templateUses[name],
        }))}
      />
    </WideSection>
  );
};
