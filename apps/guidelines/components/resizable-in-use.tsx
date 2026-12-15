"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { IconCheck } from "@pcx.agency/design-system/components/icons";
import {
  ResizableGroup,
  ResizableHandle,
  ResizablePanel,
} from "@pcx.agency/design-system/components/resizable";
import type { ResizableLayout } from "@pcx.agency/design-system/components/resizable";
import { useState } from "react";

import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { inUseWords, projectEntries, sizesLabel } from "./resizable-data";
import { ResizableFrame } from "./resizable-frame";
import { useStacking } from "./resizable-stack";
import { Facts, ScreenHead, ScreenList } from "./screen";
import { Section } from "./section";

const { list, facts } = inUseWords;

// Stacked, the list takes the greater share, because its rows are taller than they are wide.
const listWhenStacked = 55;
const factsWhenStacked = 45;

// The smallest size of each panel, in pixels, at which its words still fit: the width of a
// panel side by side, where the words wrap, and its height when the panels stack. A panel
// never scrolls, so the line stops before it would cut a row.
const smallest = {
  side: { list: "240px", facts: "240px" },
  stacked: { list: "368px", facts: "344px" },
};

// The projects of the team beside the facts of the one chosen, in two panels with a line to drag
// between them. A person gives the list more room to read the names, or the facts more room to
// read the line about the project. The sizes the last move left are read out beside the
// example. Below the tablet width the list stands over the facts.
export const ResizableInUse = function ResizableInUse() {
  const [chosen, setChosen] = useState(0);
  const [sizes, setSizes] = useState<string>(readoutWords.none);
  const { isStacked, hiddenBeforeRead } = useStacking();
  const project = projectEntries[chosen] ?? projectEntries[0];
  const limits = isStacked ? smallest.stacked : smallest.side;

  const remember = function remember(next: ResizableLayout) {
    const shares = [list, facts].map(
      (panel) => `${panel.name} ${Math.round(next[panel.id] ?? 0)}%`,
    );
    setSizes(shares.join(", "));
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The projects of a team beside the facts of the one chosen. The line between them moves to give either more room."
      head={
        <Readout label={sizesLabel} className="mt-7">
          {sizes}
        </Readout>
      }>
      <ScreenHead title={inUseWords.title} text={inUseWords.line}>
        <Button size="small">{inUseWords.action}</Button>
      </ScreenHead>
      <ResizableFrame
        height="h-100 max-tablet:h-196"
        className={hiddenBeforeRead}>
        <ResizableGroup
          key={isStacked ? "stacked" : "side"}
          orientation={isStacked ? "vertical" : "horizontal"}
          onLayoutChanged={remember}>
          <ResizablePanel
            id={list.id}
            defaultSize={`${isStacked ? listWhenStacked : list.size}%`}
            minSize={limits.list}
            className="px-5 py-2">
            <ScreenList>
              {projectEntries.map((entry, index) => (
                <li key={entry.name} className="py-2">
                  <Button
                    variant="ghost"
                    color="ink"
                    aria-current={index === chosen ? "true" : undefined}
                    className="h-auto w-full justify-start gap-3 py-2 text-left whitespace-normal aria-[current=true]:bg-(color:--button-ink)/10"
                    onClick={() => setChosen(index)}>
                    <span className="grid size-4 shrink-0 place-items-center">
                      {index === chosen ? <IconCheck /> : null}
                    </span>
                    <span className="grid min-w-0 gap-1">
                      <span className="text-body text-ink">{entry.name}</span>
                      <span className="text-small text-muted-ink">
                        Due {entry.due}
                      </span>
                    </span>
                  </Button>
                </li>
              ))}
            </ScreenList>
          </ResizablePanel>
          <ResizableHandle label={inUseWords.label} hasGrip />
          <ResizablePanel
            id={facts.id}
            defaultSize={`${isStacked ? factsWhenStacked : facts.size}%`}
            minSize={limits.facts}
            className="px-5 py-5">
            {project === undefined ? null : (
              <div aria-live="polite">
                <h3 className="text-heading text-ink">{project.name}</h3>
                <p className="mt-1 mb-5 text-body text-pretty text-muted-ink">
                  {project.line}
                </p>
                <Facts
                  isCompact
                  hasLineAbove
                  items={[
                    { term: "Type", value: project.type },
                    { term: "Due day", value: project.due },
                    { term: "Lead", value: project.lead },
                    { term: "Team", value: inUseWords.team },
                  ]}
                />
              </div>
            )}
          </ResizablePanel>
        </ResizableGroup>
      </ResizableFrame>
    </Section>
  );
};
