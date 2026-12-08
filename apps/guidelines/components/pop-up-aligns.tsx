"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  PopUp,
  PopUpTrigger,
} from "@pcx-agency/design-system/components/pop-up";

import { inWords } from "./opening-facts";
import { PlacementSection } from "./placement-section";
import { popUpAligns } from "./pop-up-data";
import { PopUpSample } from "./pop-up-sample";
import { readoutWords } from "./readout-words";

// The three alignments along the edge of the trigger, with the panel under it. The alignment
// of the last panel opened is read out beside the rows.
export const PopUpAligns = function PopUpAligns() {
  return (
    <PlacementSection
      id="alignments"
      title="Alignments"
      text={`Along the edge of its trigger, the panel stands at the start, the center or the end. Open each of the ${inWords(popUpAligns.length).toLowerCase()} to compare them.`}
      label={readoutWords.alignment}
      attribute="align"
      placements={popUpAligns}>
      {(align, onOpenChange) => (
        <PopUp onOpenChange={onOpenChange}>
          <PopUpTrigger
            render={
              <Button variant="outline" color="ink" className="w-full" />
            }>
            {align.name}
          </PopUpTrigger>
          <PopUpSample align={align.key} />
        </PopUp>
      )}
    </PlacementSection>
  );
};
