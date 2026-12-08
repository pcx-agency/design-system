"use client";

import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@pcx-agency/design-system/components/tabs";
import { useState } from "react";

import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { Section } from "./section";
import { tabsFirst, tabsLong } from "./tabs-data";
import type { TabsLine } from "./tabs-data";
import { TabsPanels } from "./tabs-panels";

// One more line in each panel a person can open here, so the example is as tall as the words
// beside it: the size of the team in the overview, and the total in the billing.
const oneMore: Partial<Record<string, TabsLine>> = {
  overview: { start: projectStory.team.label, end: projectStory.team.people },
  billing: { start: "Total", end: "$12,000, in three parts" },
};

const panels = tabsLong
  .filter((panel) => ["overview", "team", "billing"].includes(panel.value))
  .map((panel) => {
    const line = oneMore[panel.value];
    return line === undefined
      ? panel
      : { ...panel, lines: [...panel.lines, line] };
  });

// A tab that can't be chosen. It is half as strong and takes no press, and the arrow keys still
// stop on it, as Base UI does, so a person using the keyboard learns that it is there.
export const TabsDisabled = function TabsDisabled() {
  const [current, setCurrent] = useState<string>(tabsFirst);
  const name = panels.find((panel) => panel.value === current)?.name;

  return (
    <Section
      id="disabled"
      title="Disabled"
      text="A tab that is not open to the person yet. Press it, then use the arrow keys: the focus stops on it, and Enter and Space do nothing."
      head={
        <Readout label="Current tab" className="mt-7">
          {name}
        </Readout>
      }>
      <Tabs value={current} onValueChange={setCurrent}>
        <TabsList aria-label="Project sections, with one that is closed">
          {panels.map((panel) => (
            <TabsTrigger
              key={panel.value}
              value={panel.value}
              disabled={panel.value === "team"}>
              {panel.name}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsPanels panels={panels} />
      </Tabs>
    </Section>
  );
};
