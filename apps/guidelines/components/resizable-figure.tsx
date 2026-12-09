"use client";

import {
  ResizableGroup,
  ResizableHandle,
} from "@pcx-agency/design-system/components/resizable";
import { Fragment } from "react";

import { figureLabel, figurePanels } from "./resizable-data";
import { ResizableFrame } from "./resizable-frame";
import { ResizableSample } from "./resizable-sample";
import { useStacking } from "./resizable-stack";

// The two panels of the figure, live on their guides: drag the line, or focus it and press an
// arrow key. Below the tablet width they stand in a column, as every example does.
export const ResizableFigure = function ResizableFigure() {
  const { isStacked, hiddenBeforeRead } = useStacking();

  return (
    <div className="w-md max-w-full">
      <ResizableFrame height="h-52" className={hiddenBeforeRead}>
        <ResizableGroup
          key={isStacked ? "stacked" : "side"}
          orientation={isStacked ? "vertical" : "horizontal"}>
          {figurePanels.map((panel, index) => (
            <Fragment key={panel.id}>
              {index > 0 ? (
                <ResizableHandle label={figureLabel} hasGrip />
              ) : null}
              <ResizableSample panel={panel} minSize="30%" />
            </Fragment>
          ))}
        </ResizableGroup>
      </ResizableFrame>
    </div>
  );
};
