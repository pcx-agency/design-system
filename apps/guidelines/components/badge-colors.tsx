"use client";

import { Badge } from "@pcx.agency/design-system/components/badge";

import { badgeColors, badgeLooks } from "./badge-data";
import { ColorRowsForLooks } from "./color-rows-for-looks";

// Every color in every look, one row for each color. The badges are real, so they answer the
// pointer and the keyboard. The one that is pointed at, or that the keyboard is on, is read
// out beside the rows. Each one is a button here, only to be reached by the keyboard.
export const BadgeColors = function BadgeColors() {
  return (
    <ColorRowsForLooks
      id="colors"
      title="Colors"
      partName="badge"
      colors={badgeColors}
      looks={badgeLooks}
      startLook="soft">
      {(color, look, choose) => (
        <Badge
          color={color.key}
          variant={look.key}
          point
          render={<button type="button" />}
          onPointerEnter={choose}
          onFocus={choose}
          onClick={choose}>
          {look.name}
        </Badge>
      )}
    </ColorRowsForLooks>
  );
};
