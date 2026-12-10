"use client";

import { BesideForHoverCard } from "./hover-card-beside";
import { sidesForHoverCard } from "./hover-card-data";
import { inWords } from "./opening-facts";
import { PlacementSection } from "./placement-section";
import { readoutWords } from "./readout-words";

// The four sides, each with the card held open beside its words. Each link is live and opens
// the same card. The side of the last card opened is read out beside the rows. A card that has
// no room on its side opens on the other one.
export const SidesForHoverCard = function SidesForHoverCard() {
  return (
    <PlacementSection
      id="sides"
      title="Sides"
      text={`The panel opens on any of ${inWords(sidesForHoverCard.length).toLowerCase()} sides of its link. Each stands open here, and the pointer at rest on its link opens it for real.`}
      label={readoutWords.side}
      attribute="side"
      placements={sidesForHoverCard}>
      {(side, onOpenChange) => (
        <BesideForHoverCard side={side.key} onOpenChange={onOpenChange} />
      )}
    </PlacementSection>
  );
};
