"use client";

import { inWords } from "./opening-facts";
import { PlacementSection } from "./placement-section";
import { PopUpBeside } from "./pop-up-beside";
import { popUpSides } from "./pop-up-data";
import { readoutWords } from "./readout-words";

// The four sides, each with its panel held open beside its words. Each trigger is live and
// opens the same panel. The side of the last panel opened is read out beside the rows. A
// panel that has no room on its side opens on the other one.
export const PopUpSides = function PopUpSides() {
  return (
    <PlacementSection
      id="sides"
      title="Sides"
      text={`The panel opens on any of ${inWords(popUpSides.length).toLowerCase()} sides of its trigger. Each stands open here, and a press on its trigger opens it for real.`}
      label={readoutWords.side}
      attribute="side"
      placements={popUpSides}>
      {(side, onOpenChange) => (
        <PopUpBeside side={side.key} onOpenChange={onOpenChange} />
      )}
    </PlacementSection>
  );
};
