"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Menu,
  MenuCheck,
  MenuContent,
  MenuGroup,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { menuMeasures as measures } from "@pcx-agency/design-system/measures/menu";
import { useState } from "react";

import { MenuSpecimen } from "./menu-specimen";
import { Readouts } from "./readout";
import { Section } from "./section";

const densities = ["Compact", "Comfortable", "Spacious"];

// Rows that are on or off, and rows of which one is on. The menu stays open when a row is
// chosen, so several can be changed in one visit. The state is read out beside the menu.
export const MenuChoices = function MenuChoices() {
  const [showGrid, setShowGrid] = useState(true);
  const [showRulers, setShowRulers] = useState(false);
  const [density, setDensity] = useState("Comfortable");

  const readout = [
    { label: "Show grid", value: showGrid ? "On" : "Off" },
    { label: "Show rulers", value: showRulers ? "On" : "Off" },
    { label: "Density", value: density },
  ];

  return (
    <Section
      id="choices"
      title="Choices"
      text="Rows with a check, for what is on or off, and rows with a dot, for one of several."
      isFlush
      head={<Readouts items={readout} layout="beside" className="mt-7" />}>
      <MenuSpecimen
        note={`A check or a dot stands in a column of ${measures.icon} pixels at the start of the row, so the words of every row line up.`}>
        <Menu>
          <MenuTrigger render={<Button variant="secondary" />}>
            View
          </MenuTrigger>
          <MenuContent>
            <MenuGroup>
              <MenuLabel>Show</MenuLabel>
              <MenuCheck checked={showGrid} onCheckedChange={setShowGrid}>
                Show grid
              </MenuCheck>
              <MenuCheck checked={showRulers} onCheckedChange={setShowRulers}>
                Show rulers
              </MenuCheck>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>Density</MenuLabel>
              <MenuRadioGroup
                value={density}
                onValueChange={(value) => setDensity(String(value))}>
                {densities.map((entry) => (
                  <MenuRadioItem key={entry} value={entry}>
                    {entry}
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </MenuGroup>
          </MenuContent>
        </Menu>
      </MenuSpecimen>
    </Section>
  );
};
