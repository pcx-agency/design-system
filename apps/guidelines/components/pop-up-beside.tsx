"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  PopUp,
  PopUpTrigger,
} from "@pcx.agency/design-system/components/pop-up";
import type { PopUpContentProps } from "@pcx.agency/design-system/components/pop-up";

import { quietWash } from "./focus-held";
import { LayerBeside } from "./layer-beside";
import { stayInPlace } from "./layer-held";
import { popUpWords } from "./pop-up-data";
import { PopUpSample } from "./pop-up-sample";

type Side = NonNullable<PopUpContentProps["side"]>;
type Align = NonNullable<PopUpContentProps["align"]>;

// The box of each side, with the trigger at the start of the edge its panel opens from: the
// panel stands at its start, as it does without a word. The panel is 288 pixels wide and 158
// tall, 256 wide on a phone, and stands 8 pixels from its trigger: that is the padding of the
// box on its side. The measures of the Pop-up and the words of its panel set these.
const sideBoxes: Partial<Record<Side, string>> = {
  top: "w-72 flex-col items-start justify-end pt-[166px] max-phone:w-64",
  right: "h-[158px] items-start pr-[296px] max-phone:pr-[264px]",
  bottom: "w-72 items-start justify-start pb-[166px] max-phone:w-64",
  left: "h-[158px] items-start justify-end pl-[296px] max-phone:pl-[264px]",
};

// The box of each alignment, with the panel under the trigger: the trigger stands where the
// panel lines up with it.
const alignBoxes: Record<Align, string> = {
  start: "w-72 items-start justify-start pb-[166px] max-phone:w-64",
  center: "w-72 items-start justify-center pb-[166px] max-phone:w-64",
  end: "w-72 items-start justify-end pb-[166px] max-phone:w-64",
};

// The wash an outline button keeps while its panel is open, held on while the picture stands.
const triggerOpen = quietWash;

type PropsForPopUpBeside = {
  side?: Side;
  align?: Align;
  onOpenChange?: (isOpen: boolean) => void;
};

// The pop-up of the share panel, held open at one side or one alignment of its trigger, beside
// its words. The trigger is live and opens the same panel at the same place.
export const PopUpBeside = function PopUpBeside({
  side,
  align,
  onOpenChange,
}: PropsForPopUpBeside) {
  const box =
    align === undefined
      ? (sideBoxes[side ?? "bottom"] ?? "")
      : alignBoxes[align];
  return (
    <LayerBeside
      box={box}
      onOpenChange={onOpenChange}
      live={(events, isPictured) => (
        <PopUp {...events}>
          <PopUpTrigger
            render={
              <Button
                variant="outline"
                color="ink"
                size="small"
                className={isPictured ? triggerOpen : ""}
              />
            }>
            {popUpWords.trigger}
          </PopUpTrigger>
          <PopUpSample side={side} align={align} />
        </PopUp>
      )}
      held={(container) => (
        <PopUp open>
          <PopUpTrigger
            render={
              <Button
                variant="outline"
                color="ink"
                size="small"
                className="invisible"
              />
            }>
            {popUpWords.trigger}
          </PopUpTrigger>
          <PopUpSample
            side={side}
            align={align}
            container={container}
            collisionAvoidance={stayInPlace}
            initialFocus={false}
            className="max-h-none max-phone:w-64"
          />
        </PopUp>
      )}
    />
  );
};
