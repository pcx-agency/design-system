"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Hint,
  HintContent,
  HintTrigger,
} from "@pcx.agency/design-system/components/hint";
import { IconCheck } from "@pcx.agency/design-system/components/icons";

import { hintActions } from "./hint-data";
import { LayerHeld, stayInPlace } from "./layer-held";

const done = hintActions.find((action) => action.key === "done");

// The hint held open for a picture: the button at the foot of the box, the hint above it.
export const HintHeld = function HintHeld() {
  return (
    <LayerHeld className="flex h-24 w-48 items-end justify-center">
      {(container) => (
        <Hint open>
          <HintTrigger
            render={
              <Button
                variant="outline"
                color="ink"
                size="icon"
                aria-label={done?.label}
              />
            }>
            <IconCheck />
          </HintTrigger>
          <HintContent container={container} collisionAvoidance={stayInPlace}>
            {done?.label}
          </HintContent>
        </Hint>
      )}
    </LayerHeld>
  );
};
