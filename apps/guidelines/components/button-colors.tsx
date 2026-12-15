"use client";

import { Button } from "@pcx.agency/design-system/components/button";

import { buttonColors, buttonLooks } from "./button-data";
import { ColorRowsForLooks, tightInRow } from "./color-rows-for-looks";

// Every color in every look, one row for each color. The buttons are real, so they answer the
// pointer and the keyboard. The one that is pointed at, or that the keyboard is on, is read
// out beside the rows.
export const ButtonColors = function ButtonColors() {
  return (
    <ColorRowsForLooks
      id="colors"
      title="Colors"
      partName="button"
      colors={buttonColors}
      looks={buttonLooks}
      startLook="default">
      {(color, look, choose) => (
        <Button
          color={color.key}
          variant={look.key}
          className={tightInRow}
          onPointerEnter={choose}
          onFocus={choose}
          onClick={choose}>
          {look.name}
        </Button>
      )}
    </ColorRowsForLooks>
  );
};
