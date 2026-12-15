"use client";

import { HintProvider } from "@pcx.agency/design-system/components/hint";

import { HintBeside } from "./hint-beside";
import { hintSides } from "./hint-data";
import { inWords } from "./opening-facts";
import { PlacementSection } from "./placement-section";
import { readoutWords } from "./readout-words";

// The four sides, each on a button with only an icon, as a hint is for, with the hint held open
// beside its words. Each button is live and opens the same hint. The side of the last hint
// opened is read out beside the rows. A hint that has no room on its side opens on the other one.
export const HintSides = function HintSides() {
  return (
    <HintProvider>
      <PlacementSection
        id="sides"
        title="Sides"
        text={`The hint stands on any of ${inWords(hintSides.length).toLowerCase()} sides of its trigger. Each stands open here, and the pointer at rest on its button opens it for real.`}
        label={readoutWords.side}
        attribute="side"
        placements={hintSides}>
        {(side, onOpenChange) => (
          <HintBeside side={side.key} onOpenChange={onOpenChange} />
        )}
      </PlacementSection>
    </HintProvider>
  );
};
