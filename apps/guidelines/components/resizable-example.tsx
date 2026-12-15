"use client";

import {
  ResizableGroup,
  ResizableHandle,
} from "@pcx.agency/design-system/components/resizable";
import type {
  PropsForResizablePanel,
  ResizableLayout,
} from "@pcx.agency/design-system/components/resizable";
import { Fragment } from "react";

import type { ExamplePanel } from "./resizable-data";
import { ResizableFrame } from "./resizable-frame";
import { ResizableSample } from "./resizable-sample";
import { useStacking } from "./resizable-stack";

type PropsForResizableExample = {
  panels: readonly ExamplePanel[];
  // The names of the handles between the panels, in order.
  labels: readonly string[];
  // Whether the panels stand side by side, which stack below the tablet width, or always stand
  // in a column.
  direction?: "side" | "stacked";
  // The height of the frame as classes: for panels side by side, with the height they take
  // below the tablet width, and for panels that always stand in a column.
  heights?: { side: string; stacked: string };
  // The smallest size of every panel, as it is written to the package.
  minSize?: string;
  // The limits of single panels, by their ids.
  limits?: Readonly<
    Record<string, Pick<PropsForResizablePanel, "minSize" | "maxSize">>
  >;
  // Classes for every handle, where a picture holds a state of it.
  handleClassName?: string;
  isDisabled?: boolean;
  // Told the layout after a move ends, from the mouse or from the keyboard.
  onLayoutChanged?: (layout: ResizableLayout) => void;
};

const defaultHeights = { side: "h-56 max-tablet:h-72", stacked: "h-72" };

// An example of panels in its frame: a group, a sample for each panel, and a handle with a grip
// between each two. Below the tablet width the panels stand in a column, and the frame takes the
// stacked height, so each of them keeps room to read.
export const ResizableExample = function ResizableExample({
  panels,
  labels,
  direction = "side",
  heights = defaultHeights,
  minSize = "20%",
  limits = {},
  handleClassName,
  isDisabled = false,
  onLayoutChanged,
}: PropsForResizableExample) {
  const stacking = useStacking();
  const isColumn = direction === "stacked";
  const isStacked = stacking.isStacked || isColumn;

  return (
    <ResizableFrame
      height={isColumn ? heights.stacked : heights.side}
      className={isColumn ? "" : stacking.hiddenBeforeRead}>
      <ResizableGroup
        key={isStacked ? "stacked" : "side"}
        orientation={isStacked ? "vertical" : "horizontal"}
        disabled={isDisabled}
        onLayoutChanged={onLayoutChanged}>
        {panels.map((panel, index) => (
          <Fragment key={panel.id}>
            {index > 0 ? (
              <ResizableHandle
                label={labels[index - 1] ?? "Resize"}
                hasGrip
                disabled={isDisabled}
                className={handleClassName}
              />
            ) : null}
            <ResizableSample
              panel={panel}
              minSize={limits[panel.id]?.minSize ?? minSize}
              maxSize={limits[panel.id]?.maxSize}
            />
          </Fragment>
        ))}
      </ResizableGroup>
    </ResizableFrame>
  );
};
