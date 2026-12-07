"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Menu,
  MenuCheckboxItem,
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
import { Section } from "./section";

const densities = ["Compact", "Comfortable", "Spacious"];

// Rows that are on or off, and rows of which one is on. The menu stays open when a row is
// chosen, so several can be changed in one visit. The state is read out beside the menu.
export const MenuChoices = function MenuChoices() {
  const [showGrid, setShowGrid] = useState(true);
  const [showRulers, setShowRulers] = useState(false);
  const [density, setDensity] = useState("Comfortable");

  const readout = [
    { term: "Show grid", detail: showGrid ? "On" : "Off" },
    { term: "Show rulers", detail: showRulers ? "On" : "Off" },
    { term: "Density", detail: density },
  ];

  return (
    <Section
      id="choices"
      title="Choices"
      text="Rows with a check, for what is on or off, and rows with a dot, for one of several."
      isFlush
      head={
        <dl className="mt-7 grid gap-3 dash-top pt-6" aria-live="polite">
          {readout.map((entry) => (
            <div key={entry.term} className="flex justify-between gap-4">
              <dt className="label">{entry.term}</dt>
              <dd className="text-small font-semi-bold text-ink">
                {entry.detail}
              </dd>
            </div>
          ))}
        </dl>
      }>
      <MenuSpecimen
        note={`A check or a dot stands in a column of ${measures.iconSize} pixels at the start of the row, so the words of every row line up.`}>
        <Menu>
          <MenuTrigger render={<Button variant="secondary" />}>
            View
          </MenuTrigger>
          <MenuContent>
            <MenuGroup>
              <MenuLabel>Show</MenuLabel>
              <MenuCheckboxItem
                checked={showGrid}
                onCheckedChange={setShowGrid}>
                Show grid
              </MenuCheckboxItem>
              <MenuCheckboxItem
                checked={showRulers}
                onCheckedChange={setShowRulers}>
                Show rulers
              </MenuCheckboxItem>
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
