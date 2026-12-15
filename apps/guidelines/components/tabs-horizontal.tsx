"use client";

import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@pcx.agency/design-system/components/tabs";
import { useState } from "react";

import { Readout } from "./readout";
import { Section, Subheading } from "./section";
import { tabsFirst, tabsLong, tabsProject } from "./tabs-data";
import { TabsPanels } from "./tabs-panels";

// The tabs in a row, above their panels. The current tab is read out beside the example, and a
// longer list shows that only the list scrolls when the tabs are wider than their room.
export const TabsHorizontal = function TabsHorizontal() {
  const [current, setCurrent] = useState<string>(tabsFirst);
  const name = tabsProject.find((panel) => panel.value === current)?.name;

  return (
    <Section
      id="horizontal"
      title="Horizontal"
      text="The tabs stand in a row on a hairline, above their panels. Pick a tab, or move with the arrow keys."
      head={
        <Readout label="Current tab" className="mt-7">
          {name}
        </Readout>
      }>
      <Subheading>Three tabs</Subheading>
      <p className="mt-3 text-body text-pretty text-muted-ink">
        Each tab opens one part of the project, and every tab is in view.
      </p>
      <div className="mt-6">
        <Tabs value={current} onValueChange={setCurrent}>
          <TabsList aria-label="Project sections, three tabs">
            {tabsProject.map((panel) => (
              <TabsTrigger key={panel.value} value={panel.value}>
                {panel.name}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsPanels panels={tabsProject} />
        </Tabs>
      </div>
      <Subheading>A long list</Subheading>
      <p className="mt-3 text-body text-pretty text-muted-ink">
        On a narrow screen only the list scrolls, never the page.
      </p>
      <div className="mt-6">
        <Tabs defaultValue="activity">
          <TabsList aria-label="All project sections">
            {tabsLong.map((panel) => (
              <TabsTrigger key={panel.value} value={panel.value}>
                {panel.name}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsPanels panels={tabsLong} />
        </Tabs>
      </div>
    </Section>
  );
};
