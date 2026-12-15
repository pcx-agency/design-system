"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { MotionIcon } from "@pcx.agency/design-system/components/motion-icon";
import { useState } from "react";

import { motionAddress, motionCase, motionIcons } from "./iconography-data";
import { StageCase } from "./stage-case";

// The six motion icons in one row, each over its name, in the ink. Each plays once when the
// row comes into view, and the quiet button under them plays all six once more. With reduced
// motion they never play, so the button is not there. On a phone
// they stand in two rows of three.
export const IconographyMotionCase = function IconographyMotionCase() {
  const [plays, setPlays] = useState(0);
  return (
    <StageCase
      name={motionCase.name}
      description={motionCase.description}
      value={motionCase.value}
      detail={motionCase.detail}
      code={motionCase.code}
      isCodeBelow
      width="large">
      <div className="grid w-full justify-items-center gap-8">
        <ul className="grid w-full grid-cols-6 gap-6 max-phone:grid-cols-3 max-phone:gap-y-8">
          {motionIcons.map((icon) => (
            <li
              key={icon.key}
              className="grid justify-items-center gap-3 text-ink">
              <MotionIcon
                source={motionAddress(icon.key)}
                plays={plays}
                className={motionCase.sizeClass}
              />
              <span className="text-small text-muted-ink">{icon.name}</span>
            </li>
          ))}
        </ul>
        <Button
          type="button"
          variant="ghost"
          size="small"
          className="motion-reduce:hidden"
          onClick={() => {
            setPlays((count) => count + 1);
          }}>
          {motionCase.again}
        </Button>
      </div>
    </StageCase>
  );
};
