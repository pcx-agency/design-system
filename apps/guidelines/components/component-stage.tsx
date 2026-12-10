import type { ReactNode } from "react";

import { StagePoints } from "./stage-points";

type ComponentStageProps = {
  // The size of the stage, as classes.
  size: string;
  // A field under the component, as classes, for one that only reads on another ground.
  field?: string;
  // The guides touch the four edges of the component, with no room between. For a component
  // that is shown enlarged, where the room would take the width it needs.
  isTight?: boolean;
  children: ReactNode;
};

// The room between a component and its guides.
const room = "px-10 py-8 max-phone:px-6 max-phone:py-6";

// One component on dashed guides, like a specimen of type. It stands in a frame with room on
// each side, so it never touches a line or a point, unless the stage is tight. The lines run
// to the edges of the stage, which clips them.
export const ComponentStage = function ComponentStage({
  size,
  field = "",
  isTight = false,
  children,
}: ComponentStageProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-clip px-frame-padding ${size}`}>
      <div
        className={`guides w-fit max-w-full transition-colors duration-motion ${isTight ? "" : room} ${field}`}>
        {children}
        <StagePoints />
      </div>
    </div>
  );
};
