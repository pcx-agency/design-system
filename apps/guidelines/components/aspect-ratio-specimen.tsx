import { AspectRatio } from "@pcx.agency/design-system/components/aspect-ratio";
import type { ReactNode } from "react";

import { ratioValue } from "./aspect-ratio-data";
import type { RatioKey } from "./aspect-ratio-data";
import { Cover } from "./cover";
import type { CoverColor } from "./cover";

type PropsForRatioPicture = {
  kind: RatioKey;
  color: CoverColor;
  // The width of the box, as classes. A box takes the width of its column by default.
  className?: string;
  // What is written on the picture, at its foot.
  children?: ReactNode;
};

// A picture held at a ratio: the Aspect ratio with the corner of a control, and a cover in a
// tint of a brand color that fills it. The sample project has no photographs, so the cover
// stands for one. What is written on it stands at its foot, at the start, in the ink of the
// color.
// Every example of the page draws its pictures with this, so they share one corner and one
// room.
export const RatioPicture = function RatioPicture({
  kind,
  color,
  className,
  children,
}: PropsForRatioPicture) {
  return (
    <AspectRatio
      ratio={ratioValue(kind)}
      className={`rounded-control ${className ?? ""}`}>
      <Cover color={color} className="flex items-end p-4 max-phone:p-3">
        {children}
      </Cover>
    </AspectRatio>
  );
};
