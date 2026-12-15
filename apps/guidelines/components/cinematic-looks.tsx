import { looks } from "@pcx.agency/design-system/cinematic";

import { picturesForLooks, titleOf } from "./cinematic-data";
import { ShotsInRows } from "./cinematic-figures";
import { StripSection } from "./section";

// The two looks side by side, on the same picture, so the blur alone changes from one to the
// next.
export const CinematicLooks = function CinematicLooks() {
  return (
    <StripSection id="looks" title="Looks" note="Sharp, or a lens">
      <ShotsInRows
        figures={looks.map((look) => ({
          key: look.name,
          shot: picturesForLooks[look.name],
          name: titleOf(look.name),
          text: look.description,
        }))}
      />
    </StripSection>
  );
};
