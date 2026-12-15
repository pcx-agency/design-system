"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Hint,
  HintContent,
  HintTrigger,
} from "@pcx.agency/design-system/components/hint";
import type { HintContentProps } from "@pcx.agency/design-system/components/hint";
import { IconCheck } from "@pcx.agency/design-system/components/icons";

import { quietWash } from "./focus-held";
import { hintWords } from "./hint-data";
import { LayerBeside } from "./layer-beside";
import { stayInPlace } from "./layer-held";

type Side = NonNullable<HintContentProps["side"]>;

// The box of each side, with the button in the middle of the edge its hint opens from, as the
// hint stands in the middle of its button without a word. The hint of the button is a little
// over 110 pixels wide and 32 tall, and stands 8 pixels from its button, so 120 pixels of padding
// on its side hold it. The measures of the Hint and its words set these.
const boxes: Partial<Record<Side, string>> = {
  top: "w-32 flex-col items-center justify-end pt-10",
  right: "h-10 items-center pr-[120px]",
  bottom: "w-32 items-start justify-center pb-10",
  left: "h-10 items-center justify-end pl-[120px]",
};

// The wash a button keeps while the pointer rests on it, held on while the picture stands.
const triggerOpen = quietWash;

type PropsForHintBeside = {
  side: Side;
  onOpenChange?: (isOpen: boolean) => void;
};

// The hint of a button with only an icon, held open at one side of it, beside its words. The
// button is live and opens the same hint at the same side.
export const HintBeside = function HintBeside({
  side,
  onOpenChange,
}: PropsForHintBeside) {
  return (
    <LayerBeside
      box={boxes[side] ?? ""}
      onOpenChange={onOpenChange}
      live={(events, isPictured) => (
        <Hint {...events}>
          <HintTrigger
            render={
              <Button
                variant="outline"
                color="ink"
                size="icon"
                aria-label={hintWords.label}
                className={isPictured ? triggerOpen : ""}
              />
            }>
            <IconCheck />
          </HintTrigger>
          <HintContent side={side}>{hintWords.label}</HintContent>
        </Hint>
      )}
      held={(container) => (
        <Hint open>
          <HintTrigger
            render={
              <Button
                variant="outline"
                color="ink"
                size="icon"
                aria-label={hintWords.label}
                className="invisible"
              />
            }>
            <IconCheck />
          </HintTrigger>
          <HintContent
            side={side}
            container={container}
            collisionAvoidance={stayInPlace}>
            {hintWords.label}
          </HintContent>
        </Hint>
      )}
    />
  );
};
