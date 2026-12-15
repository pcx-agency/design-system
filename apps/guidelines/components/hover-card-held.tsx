"use client";

import {
  HoverCard,
  TriggerForHoverCard,
} from "@pcx.agency/design-system/components/hover-card";

import { wordsForHoverCard } from "./hover-card-data";
import { SampleForHoverCard } from "./hover-card-sample";
import { LayerHeld, stayInPlace } from "./layer-held";
import { stayOnPage } from "./sample-link";

// The hover card held open for a picture: the link at the middle of the top of the box, and
// the card under it, centered on it. The box is as wide as the card and as tall as the two
// with the room between them: a link of 26 pixels, 8 of room and a card of 182.
export const PictureForHoverCard = function PictureForHoverCard() {
  return (
    <LayerHeld className="flex h-54 w-64 items-start justify-center">
      {(container) => (
        <HoverCard open>
          <TriggerForHoverCard
            href={wordsForHoverCard.address}
            onClick={stayOnPage}>
            {wordsForHoverCard.name}
          </TriggerForHoverCard>
          <SampleForHoverCard
            container={container}
            collisionAvoidance={stayInPlace}
            className="max-h-none"
          />
        </HoverCard>
      )}
    </LayerHeld>
  );
};
