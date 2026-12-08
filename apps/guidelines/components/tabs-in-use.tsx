"use client";

import { Badge } from "@pcx-agency/design-system/components/badge";
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@pcx-agency/design-system/components/tabs";
import { useState } from "react";

import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";
import { tabsFirst, tabsProject } from "./tabs-data";
import { TabsPanels } from "./tabs-panels";

const { name, type, team } = projectStory;

// The page of a project: its name and its state at the head, then the tabs across the full
// width, and a panel of real content under each. The panels are plain lists, so a search engine
// reads them whether or not the tab is current.
export const TabsInUse = function TabsInUse() {
  const [current, setCurrent] = useState<string>(tabsFirst);
  const currentName = tabsProject.find(
    (panel) => panel.value === current,
  )?.name;

  return (
    <Section
      id="in-use"
      title="In use"
      text="The page of one project in the tool. The words of the panels that are not current stay in the HTML, hidden, so a search engine still reads them."
      head={
        <Readout label="Current tab" className="mt-7">
          {currentName}
        </Readout>
      }>
      <ScreenHead
        title={name.value}
        text={`${type.groups[0].choices[0].label} for a team of ${team.words}, started on May 4`}>
        <Badge point>In progress</Badge>
      </ScreenHead>
      <Tabs value={current} onValueChange={setCurrent}>
        <TabsList aria-label={`${name.value}, sections`}>
          {tabsProject.map((panel) => (
            <TabsTrigger key={panel.value} value={panel.value}>
              {panel.name}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsPanels panels={tabsProject} />
      </Tabs>
    </Section>
  );
};
