"use client";

import { ResizablePanel } from "@pcx.agency/design-system/components/resizable";
import type { PropsForResizablePanel } from "@pcx.agency/design-system/components/resizable";
import { useState } from "react";
import type { ReactNode } from "react";

import type { ExamplePanel } from "./resizable-data";

type PropsForResizableSample = Omit<
  PropsForResizablePanel,
  "children" | "defaultSize" | "id"
> & {
  // More under the share, such as a button that works on the panel.
  children?: ReactNode;
  // The panel of the example: its id, its name and its first size.
  panel: ExamplePanel;
  // Told the size, as a whole percentage, each time the panel changes.
  onSizeChange?: (size: number) => void;
};

// One panel of an example, centered in its room: its name in the heading style, and under it
// the share of the group it takes now, in whole percent. The share changes as the line is
// dragged, so a person sees the sizes move. It has room at its sides only, so the two lines fit
// a stacked panel at its smallest size, and a panel never scrolls.
export const ResizableSample = function ResizableSample({
  panel,
  children,
  onSizeChange,
  onResize,
  ...props
}: PropsForResizableSample) {
  const [size, setSize] = useState(panel.size);

  return (
    <ResizablePanel
      id={panel.id}
      defaultSize={`${panel.size}%`}
      className="grid content-center justify-items-center gap-1 px-4 text-center"
      onResize={(next, id, previous) => {
        const share = Math.round(next.asPercentage);
        setSize(share);
        onSizeChange?.(share);
        onResize?.(next, id, previous);
      }}
      {...props}>
      <p className="text-heading text-ink">{panel.name}</p>
      <p className="text-small text-muted-ink tabular-nums">{size}%</p>
      {children}
    </ResizablePanel>
  );
};
