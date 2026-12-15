"use client";

import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@pcx.agency/design-system/components/tabs";
import { useState } from "react";

import { Readouts } from "./readout";
import { Row } from "./row";
import { Section } from "./section";
import { tabsLong } from "./tabs-data";
import { TabsPanels } from "./tabs-panels";

// The two directions of the tabs, one row each: a long list in a row, where only the list
// scrolls when the tabs are wider than their room, and a column beside its panels, with the line
// at its end. The tab chosen last is read out under the rows.
export const TabsDirections = function TabsDirections() {
  const [current, setCurrent] = useState<string>("activity");
  const name = tabsLong.find((panel) => panel.value === current)?.name;

  return (
    <Section
      id="directions"
      title="Directions"
      text="The tabs stand in a row on a hairline above their panels, or in a column beside them. Pick a tab, or move with the arrow keys.">
      <ul className="dash-between">
        <Row
          width="full"
          name="A long list"
          description="The tabs stand in a row, and on a narrow screen only the list scrolls, never the page. The left and right arrow keys move the focus."
          code="TabsList">
          <div className="w-full">
            <Tabs value={current} onValueChange={setCurrent}>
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
        </Row>
        <Row
          width="full"
          name="Vertical"
          description="With the orientation set to vertical, the tabs stand in a column, and the line stands at their end. The up and down arrow keys move the focus."
          code='orientation="vertical"'>
          <div className="w-full">
            <Tabs
              orientation="vertical"
              value={current}
              onValueChange={setCurrent}>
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
          </div>
        </Row>
      </ul>
      <Readouts
        layout="beside"
        className="mt-10"
        items={[{ label: "Current tab", value: name }]}
      />
    </Section>
  );
};
