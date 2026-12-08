"use client";

import { useState } from "react";

import { ComponentStage } from "./component-stage";
import { navigationMenuPanels } from "./navigation-menu-data";
import { NavigationMenuExample } from "./navigation-menu-example";
import { Readouts } from "./readout";
import { readoutWords } from "./readout-words";
import { Section } from "./section";

// The bar of a sample tool for projects: two triggers with their panels, and a plain link. The
// panel that is open and the last link pressed are read out beside it.
export const NavigationMenuBar = function NavigationMenuBar() {
  const [open, setOpen] = useState<string | null>(null);
  const [pressed, setPressed] = useState<string>(readoutWords.none);
  const openName =
    navigationMenuPanels.find((panel) => panel.key === open)?.name ??
    readoutWords.none;

  return (
    <Section
      id="bar"
      title="Bar"
      text="Two triggers, each with its panel, and a plain link. Rest the pointer on a trigger, press it, or reach it with Tab and open it with the down arrow key. Move from one trigger to the other and the surface changes its size to the new links."
      head={
        <Readouts
          className="mt-7"
          items={[
            { label: "Open panel", value: openName },
            { label: "Last action", value: pressed },
          ]}
        />
      }
      isFlush>
      {/* The bar stands on its guides in the middle of the block, as the trigger of a menu
          does on its page, and its panel opens over the page. The panel stands in the middle
          of its trigger, so the wide one stays inside the block as the bar does. */}
      <ComponentStage size="min-h-60 w-full grow">
        <NavigationMenuExample
          label="Sample bar"
          value={open}
          onValueChange={setOpen}
          onFollow={setPressed}
          align="center"
        />
      </ComponentStage>
    </Section>
  );
};
