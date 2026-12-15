import { backgrounds } from "@pcx.agency/design-system/cinematic";

import { picturesForBackgrounds, titleOf } from "./cinematic-data";
import { ShotsInRows } from "./cinematic-figures";
import { StripSection } from "./section";

// The four backgrounds on the pair template, in one family, so the device behind the screens
// alone changes from one picture to the next. Each is flat, drawn with the devices of the brand
// at twice their size, and none of them shows the mark of the brand.
export const CinematicBackgrounds = function CinematicBackgrounds() {
  return (
    <StripSection
      id="backgrounds"
      title="Backgrounds"
      note="Flat, never the mark">
      <ShotsInRows
        figures={backgrounds.map((background) => ({
          key: background.name,
          shot: picturesForBackgrounds[background.name],
          name: titleOf(background.name),
          text: background.description,
        }))}
      />
    </StripSection>
  );
};
