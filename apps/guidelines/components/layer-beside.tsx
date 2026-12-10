"use client";

import { useState } from "react";
import type { ReactNode } from "react";

import { LayerHeld } from "./layer-held";

// What the live part calls as its panel opens and closes.
export type EventsForLayerBeside = {
  onOpenChange: (isOpen: boolean) => void;
  onOpenChangeComplete: (isOpen: boolean) => void;
};

type PropsForLayerBeside = {
  // The size of the box and where the trigger stands in it, as classes. The room the panel
  // takes beside the trigger is padding of the box on that side, so the box is as large as the
  // trigger, the room between the two and the panel, and no larger.
  box: string;
  // The live part: its trigger, and its panel, which opens on a press or the pointer. It calls
  // the events it is given, and it is told while the picture stands, so its trigger keeps the
  // look it has while its panel is open.
  live: (events: EventsForLayerBeside, isPictured: boolean) => ReactNode;
  // The part held open for the picture, in the box it is given: its trigger is unseen and
  // stands where the live trigger stands, because the box of the picture is laid out the same.
  held: (container: HTMLElement) => ReactNode;
  // Called as the live panel opens and closes, such as for a read-out.
  onOpenChange?: (isOpen: boolean) => void;
};

// A small panel beside its trigger, held open beside its words, as the menus of the Menu page
// stand. While the live panel is closed, a picture of it stands at its side of the trigger, in
// the very place it opens. The trigger is live: it opens the panel itself over the picture, and
// the picture goes once the panel stands, so it never blinks. The picture is inert, and the
// pointer passes through it, so only the live trigger and panel take the pointer and the keys.
// The pages of the pop-up, the hover card and the hint show their sides with this.
export const LayerBeside = function LayerBeside({
  box,
  live,
  held,
  onOpenChange,
}: PropsForLayerBeside) {
  const [isPictured, setIsPictured] = useState(true);
  const events: EventsForLayerBeside = {
    onOpenChange: (isOpen) => {
      if (!isOpen) {
        setIsPictured(true);
      }
      onOpenChange?.(isOpen);
    },
    onOpenChangeComplete: (isOpen) => {
      if (isOpen) {
        setIsPictured(false);
      }
    },
  };

  return (
    <div className={`relative flex max-w-full ${box}`}>
      {live(events, isPictured)}
      {isPictured ? (
        <div className="pointer-events-none absolute inset-0">
          <LayerHeld className={`flex size-full ${box}`}>{held}</LayerHeld>
        </div>
      ) : null}
    </div>
  );
};
