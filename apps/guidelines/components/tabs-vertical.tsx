"use client";

import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@pcx.agency/design-system/components/tabs";
import { useState } from "react";

import { Readout } from "./readout";
import { Section } from "./section";
import { tabsLong } from "./tabs-data";
import { TabsPanels } from "./tabs-panels";

// The tabs in a column, beside their panels, with the line at their end. The arrow keys that
// move are up and down here.
export const TabsVertical = function TabsVertical() {
  const [current, setCurrent] = useState<string>("activity");
  const name = tabsLong.find((panel) => panel.value === current)?.name;

  return (
    <Section
      id="vertical"
      title="Vertical"
      text="With the orientation set to vertical, the tabs stand in a column, and the line stands at their end. The up and down arrow keys move the focus."
      head={
        <Readout label="Current tab" className="mt-7">
          {name}
        </Readout>
      }>
      <Tabs orientation="vertical" value={current} onValueChange={setCurrent}>
        <TabsList aria-label="Project settings">
          {tabsLong.map((panel) => (
            <TabsTrigger
              key={panel.value}
              value={panel.value}
              className="min-w-28">
              {panel.name}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsPanels panels={tabsLong} isBeside />
      </Tabs>
    </Section>
  );
};
