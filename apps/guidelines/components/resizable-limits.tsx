"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  ResizableGroup,
  ResizableHandle,
  useResizableControls,
} from "@pcx-agency/design-system/components/resizable";
import type { ResizableLayout } from "@pcx-agency/design-system/components/resizable";
import { useState } from "react";

import { Readouts } from "./readout";
import { readoutWords } from "./readout-words";
import { collapseWords, exampleLimits } from "./resizable-data";
import type { ExampleLimit } from "./resizable-data";
import { ResizableExample } from "./resizable-example";
import { ResizableFrame } from "./resizable-frame";
import { ResizableSample } from "./resizable-sample";
import { useStacking } from "./resizable-stack";
import { Row } from "./row";
import { Section } from "./section";

type Key = ExampleLimit["key"];

// The sizes of the panels of a limit after a move, in whole percent: "Projects 30%, Details 70%".
const sizesIn = function sizesIn(
  limit: ExampleLimit,
  layout: ResizableLayout,
): string {
  return limit.panels
    .map((panel) => `${panel.name} ${Math.round(layout[panel.id] ?? 0)}%`)
    .join(", ");
};

const [range, collapse] = exampleLimits;

// The limits of a panel: a smallest and a greatest size, and a panel that collapses. The sizes
// the last move left are read out beside the examples. The collapsing panel has a button that
// does what the key Enter does on its line, so a person without a keyboard or a pointer
// that drags can open it too. The panel with the button keeps a greater smallest size, so its
// name, its share and the button fit when the panels stack. A hidden panel shows nothing.
export const ResizableLimits = function ResizableLimits() {
  const [sizes, setSizes] = useState<Record<Key, string>>({
    range: readoutWords.none,
    collapse: readoutWords.none,
  });
  const [isCollapsed, setIsCollapsed] = useState(false);
  const controls = useResizableControls();
  const { isStacked, hiddenBeforeRead } = useStacking();

  const [pages, layout] = collapse.panels;
  const remember = function remember(limit: ExampleLimit) {
    return (next: ResizableLayout) =>
      setSizes((before) => ({ ...before, [limit.key]: sizesIn(limit, next) }));
  };
  const toggle = function toggle() {
    if (isCollapsed) {
      controls.current?.expand();
    } else {
      controls.current?.collapse();
    }
  };

  return (
    <Section
      id="limits"
      title="Limits"
      text="A panel keeps a smallest and a greatest size, and one can collapse. The sizes that the last move left are read out beside the examples."
      head={
        <Readouts
          className="mt-7"
          items={exampleLimits.map((limit) => ({
            label: limit.name,
            value: sizes[limit.key],
          }))}
        />
      }>
      <ul className="dash-between">
        <Row
          width="full"
          name={range.name}
          description={range.description}
          code={range.code}>
          <ResizableExample
            panels={range.panels}
            labels={[range.label]}
            minSize="30%"
            limits={{
              [range.panels[0].id]: { minSize: "20%", maxSize: "70%" },
            }}
            onLayoutChanged={remember(range)}
          />
        </Row>
        <Row
          width="full"
          name={collapse.name}
          description={collapse.description}
          code={collapse.code}>
          <ResizableFrame className={hiddenBeforeRead}>
            <ResizableGroup
              key={isStacked ? "stacked" : "side"}
              orientation={isStacked ? "vertical" : "horizontal"}
              onLayoutChanged={remember(collapse)}>
              <ResizableSample
                panel={pages}
                collapsible
                collapsedSize="0%"
                minSize="20%"
                panelRef={controls}
                onSizeChange={(size) => setIsCollapsed(size === 0)}
              />
              <ResizableHandle label={collapse.label} hasGrip />
              <ResizableSample panel={layout} minSize="40%">
                <Button
                  variant="outline"
                  color="ink"
                  size="small"
                  className="mt-2"
                  aria-controls={pages.id}
                  aria-expanded={!isCollapsed}
                  onClick={toggle}>
                  {isCollapsed ? collapseWords.show : collapseWords.hide}
                </Button>
              </ResizableSample>
            </ResizableGroup>
          </ResizableFrame>
        </Row>
      </ul>
    </Section>
  );
};
