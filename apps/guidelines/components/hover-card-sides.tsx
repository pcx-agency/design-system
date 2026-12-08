"use client";

import {
  HoverCard,
  TriggerForHoverCard,
} from "@pcx-agency/design-system/components/hover-card";

import { wordsForHoverCard, sidesForHoverCard } from "./hover-card-data";
import { SampleForHoverCard } from "./hover-card-sample";
import { inWords } from "./opening-facts";
import { PlacementSection } from "./placement-section";
import { readoutWords } from "./readout-words";
import { stayOnPage } from "./sample-link";

// The four sides, each on a link. The side of the last card opened is read out beside the rows.
// A card that has no room on its side opens on the other one.
export const SidesForHoverCard = function SidesForHoverCard() {
  return (
    <PlacementSection
      id="sides"
      title="Sides"
      text={`The card opens on any of ${inWords(sidesForHoverCard.length).toLowerCase()} sides of its link. Rest the pointer on one to open its card.`}
      label={readoutWords.side}
      attribute="side"
      placements={sidesForHoverCard}>
      {(side, onOpenChange) => (
        <HoverCard onOpenChange={onOpenChange}>
          <TriggerForHoverCard
            href={wordsForHoverCard.address}
            onClick={stayOnPage}>
            {side.name}
          </TriggerForHoverCard>
          <SampleForHoverCard side={side.key} />
        </HoverCard>
      )}
    </PlacementSection>
  );
};
