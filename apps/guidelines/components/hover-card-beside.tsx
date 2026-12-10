"use client";

import {
  HoverCard,
  TriggerForHoverCard,
} from "@pcx-agency/design-system/components/hover-card";
import type { PropsForContentForHoverCard } from "@pcx-agency/design-system/components/hover-card";

import { wordsForHoverCard } from "./hover-card-data";
import { SampleForHoverCard } from "./hover-card-sample";
import { LayerBeside } from "./layer-beside";
import { stayInPlace } from "./layer-held";
import { stayOnPage } from "./sample-link";

type Side = NonNullable<PropsForContentForHoverCard["side"]>;

// The box of each side, with the link in the middle of the edge its card opens from, as the
// card stands in the middle of its link without a word. The card is 256 pixels wide and 182
// tall, and stands 8 pixels from its link: that is the padding of the box on its side. On a
// phone the card at the start or the end of its link is 208 pixels wide, so the two fit the
// width of the row, and its words take a line more. The measures of the Hover card and the
// words of its card set these.
const boxes: Partial<Record<Side, string>> = {
  top: "w-64 flex-col items-center justify-end pt-[190px]",
  right:
    "h-[182px] items-center pr-[264px] max-phone:h-[202px] max-phone:pr-[216px]",
  bottom: "w-64 items-start justify-center pb-[190px]",
  left: "h-[182px] items-center justify-end pl-[264px] max-phone:h-[202px] max-phone:pl-[216px]",
};

// The narrower card of a phone, at the start or the end of its link.
const narrow: Partial<Record<Side, string>> = {
  right: "max-phone:w-52",
  left: "max-phone:w-52",
};

type PropsForBesideForHoverCard = {
  side: Side;
  onOpenChange?: (isOpen: boolean) => void;
};

// The card of the project, held open at one side of its link, beside its words. The link is
// live and opens the same card at the same side. While the picture stands, the line under the
// link is solid, as it is while its card is open. A press on the link is stopped, so the page
// stays where it is.
export const BesideForHoverCard = function BesideForHoverCard({
  side,
  onOpenChange,
}: PropsForBesideForHoverCard) {
  return (
    <LayerBeside
      box={boxes[side] ?? ""}
      onOpenChange={onOpenChange}
      live={(events, isPictured) => (
        <HoverCard {...events}>
          <TriggerForHoverCard
            href={wordsForHoverCard.address}
            className={isPictured ? "decoration-solid" : ""}
            onClick={stayOnPage}>
            {wordsForHoverCard.name}
          </TriggerForHoverCard>
          <SampleForHoverCard side={side} />
        </HoverCard>
      )}
      held={(container) => (
        <HoverCard open>
          <TriggerForHoverCard
            href={wordsForHoverCard.address}
            className="invisible"
            onClick={stayOnPage}>
            {wordsForHoverCard.name}
          </TriggerForHoverCard>
          <SampleForHoverCard
            side={side}
            container={container}
            collisionAvoidance={stayInPlace}
            className={`max-h-none ${narrow[side] ?? ""}`}
          />
        </HoverCard>
      )}
    />
  );
};
