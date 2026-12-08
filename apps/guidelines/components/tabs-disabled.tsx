"use client";

import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@pcx-agency/design-system/components/tabs";
import { useState } from "react";

import { Readout } from "./readout";
import { Section } from "./section";
import { tabsFirst, tabsLong } from "./tabs-data";
import { TabsPanels } from "./tabs-panels";

const panels = tabsLong.filter((panel) =>
  ["overview", "team", "billing"].includes(panel.value),
);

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
