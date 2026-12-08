"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  PopUp,
  PopUpTrigger,
} from "@pcx-agency/design-system/components/pop-up";

import { inWords } from "./opening-facts";
import { PlacementSection } from "./placement-section";
import { popUpSides } from "./pop-up-data";
import { PopUpSample } from "./pop-up-sample";
import { readoutWords } from "./readout-words";

// The four sides, each opened from a button. The side of the last panel opened is read out
// beside the rows. A panel that has no room on its side opens on the other one.
export const PopUpSides = function PopUpSides() {
  return (
    <PlacementSection
      id="sides"
      title="Sides"
      text={`The panel opens on any of ${inWords(popUpSides.length).toLowerCase()} sides of its trigger. Open one to see where its panel stands.`}
      label={readoutWords.side}
      attribute="side"
      placements={popUpSides}>
      {(side, onOpenChange) => (
        <PopUp onOpenChange={onOpenChange}>
          <PopUpTrigger
            render={
              <Button variant="outline" color="ink" className="w-full" />
            }>
            {side.name}
          </PopUpTrigger>
          <PopUpSample side={side.key} />
        </PopUp>
      )}
    </PlacementSection>
  );
};
