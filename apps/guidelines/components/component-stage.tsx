import type { ReactNode } from "react";

import { StagePoints } from "./stage-points";

type ComponentStageProps = {
  // The size of the stage, as classes.
  size: string;
  // A field under the component, as classes, for one that only reads on another ground.
  field?: string;
  children: ReactNode;
};

// One component on dashed guides, like a specimen of type. It stands in a frame with room on
// each side, so it never touches a line or a point. The lines run to the edges of the stage,
// which clips them.
export const ComponentStage = function ComponentStage({
  size,
  field = "",
  children,
}: ComponentStageProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-clip px-frame-padding ${size}`}>
      <div
        className={`guides w-fit max-w-full px-10 py-8 transition-colors duration-140 max-phone:px-6 max-phone:py-6 ${field}`}>
        {children}
        <StagePoints />
      </div>
    </div>
  );
};
