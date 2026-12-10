"use client";

import { inWords } from "./opening-facts";
import { PlacementSection } from "./placement-section";
import { PopUpBeside } from "./pop-up-beside";
import { popUpAligns } from "./pop-up-data";
import { readoutWords } from "./readout-words";

// The three alignments along the edge of the trigger, with the panel held open under it beside
// its words. Each trigger is live and opens the same panel. The alignment of the last panel
// opened is read out beside the rows.
export const PopUpAligns = function PopUpAligns() {
  return (
    <PlacementSection
      id="alignments"
      title="Alignments"
      text={`Along the edge of its trigger, the panel stands at the start, the center or the end. The ${inWords(popUpAligns.length).toLowerCase()} stand open here to compare them.`}
      label={readoutWords.alignment}
      attribute="align"
      placements={popUpAligns}>
      {(align, onOpenChange) => (
        <PopUpBeside align={align.key} onOpenChange={onOpenChange} />
      )}
    </PlacementSection>
  );
};
