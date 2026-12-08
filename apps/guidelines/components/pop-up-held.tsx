"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  PopUp,
  PopUpTrigger,
} from "@pcx-agency/design-system/components/pop-up";

import { LayerHeld, stayInPlace } from "./layer-held";
import { popUpWords } from "./pop-up-data";
import { PopUpSample } from "./pop-up-sample";

// The pop-up held open for a picture: the trigger at the middle of the top of the box, and the
// panel under it, centered on it. The box is as wide as the panel and as tall as the two with
// the room between them. On a phone the panel is 256 pixels wide, so it stays inside the figure.
export const PopUpHeld = function PopUpHeld() {
  return (
    <LayerHeld className="flex h-[198px] w-72 items-start justify-center max-phone:w-64">
      {(container) => (
        <PopUp open>
          <PopUpTrigger
            render={<Button variant="outline" color="ink" size="small" />}>
            {popUpWords.trigger}
          </PopUpTrigger>
          <PopUpSample
            align="center"
            container={container}
            collisionAvoidance={stayInPlace}
            initialFocus={false}
            className="max-h-none max-phone:w-64"
          />
        </PopUp>
      )}
    </LayerHeld>
  );
};
