"use client";

import { Button } from "@pcx-agency/design-system/components/button";

import { buttonColors, buttonLooks } from "./button-data";
import { ColorRowsForLooks } from "./color-rows-for-looks";

// Below the wide width a row is tight, so its buttons take the small size.
const tight = "max-wide:h-8 max-wide:gap-1.5 max-wide:px-3 max-wide:text-small";

// Every color in every look, one row for each color. The buttons are real, so they answer the
// pointer and the keyboard. The one that is pointed at, or that the keyboard is on, is read
// out beside the rows.
export const ButtonColors = function ButtonColors() {
  return (
    <ColorRowsForLooks
      partName="button"
      colors={buttonColors}
      looks={buttonLooks}
      startLook="default">
      {(color, look, choose) => (
        <Button
          color={color.key}
          variant={look.key}
          className={tight}
          onPointerEnter={choose}
          onFocus={choose}
          onClick={choose}>
          {look.name}
        </Button>
      )}
    </ColorRowsForLooks>
  );
};
