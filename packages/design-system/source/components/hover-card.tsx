"use client";

import { PreviewCard as PrimitiveForPreviewCard } from "@base-ui/react/preview-card";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { layerClasses } from "./layer.ts";

// A preview of what a link leads to, in a panel. It is on Base UI's preview card, and the
// parts carry "ForHoverCard" in their names because the name of the part ends in a long letter.
export type PropsForHoverCard = PrimitiveForPreviewCard.Root.Props;

// The hover card itself. It draws nothing: it holds whether the card is open, and its trigger
// and its content stand inside it. It opens for a pointer and for the keyboard focus, never
// for a touch.
export const HoverCard = function HoverCard(props: PropsForHoverCard) {
  return <PrimitiveForPreviewCard.Root data-slot="hover-card" {...props} />;
};

export type PropsForTriggerForHoverCard =
  ClassNamed<PrimitiveForPreviewCard.Trigger.Props>;

// The link that opens the card. It is a real link, so give it an `href`: a card is only a
// preview, and everything it shows must also stand at that address. It is drawn as a link in
// a line of text: the ink, semi-bold, with a dashed underline that turns solid under the
// pointer and while the card is open.
export const TriggerForHoverCard = function TriggerForHoverCard({
  className,
  ...props
}: PropsForTriggerForHoverCard) {
  return (
    <PrimitiveForPreviewCard.Trigger
      data-slot="hover-card-trigger"
      className={classNames(
        "rounded-control font-semi-bold text-ink underline decoration-dashed decoration-1 underline-offset-4 hover:decoration-solid data-popup-open:decoration-solid",
        buttonClasses.focus,
        className,
      )}
      {...props}
    />
  );
};

export type PropsForContentForHoverCard =
  ClassNamed<PrimitiveForPreviewCard.Popup.Props> &
    Pick<
      PrimitiveForPreviewCard.Positioner.Props,
      "align" | "alignOffset" | "side" | "sideOffset" | "collisionAvoidance"
    > &
    Pick<PrimitiveForPreviewCard.Portal.Props, "container">;

// The card: the panel of the menu, 256 pixels wide, with 16 pixels of room inside. It sits 8
// pixels from its link and keeps 8 pixels from the edge of the window. Nothing in it takes the
// keyboard, because the focus stays on the link: put no button or link in it that a person
// must reach. `container` moves it from the end of the page into another element, which must
// stand at a position of its own. `collisionAvoidance` says what the card does where the
// window has no room: by default it turns to the other side, and a caller can hold it in place.
export const ContentForHoverCard = function ContentForHoverCard({
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 8,
  collisionAvoidance,
  container,
  className,
  ...props
}: PropsForContentForHoverCard) {
  return (
    <PrimitiveForPreviewCard.Portal container={container}>
      <PrimitiveForPreviewCard.Positioner
        className={layerClasses.positioner}
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
        collisionPadding={8}>
        <PrimitiveForPreviewCard.Popup
          data-slot="hover-card-content"
          className={classNames(
            layerClasses.panel,
            layerClasses.motion,
            "max-h-(--available-height) w-64 max-w-(--available-width) origin-(--transform-origin) overflow-y-auto p-4 text-small text-ink",
            className,
          )}
          {...props}
        />
      </PrimitiveForPreviewCard.Positioner>
    </PrimitiveForPreviewCard.Portal>
  );
};
