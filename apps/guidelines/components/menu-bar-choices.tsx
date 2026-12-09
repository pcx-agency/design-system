"use client";

import {
  MenuCheck,
  MenuGroup,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
} from "@pcx-agency/design-system/components/menu";
import { useState } from "react";

import { choiceExamples, densities, viewChecks } from "./menu-bar-data";
import { MenuBarShown } from "./menu-bar-shown";
import type { BarMenu } from "./menu-bar-shown";
import { Readouts } from "./readout";
import { Row } from "./row";
import { Section } from "./section";

type Density = (typeof densities)[number];

// Rows that are on or off, and rows of which one is on, each menu shown open under its trigger.
// Both menus stand in one bar, so the two rows of the section show the same triggers. The menu
// stays open when a row is chosen, so several can be changed in one visit. The picture shows
// the state too, and the state is read out beside the rows.
export const MenuBarChoices = function MenuBarChoices() {
  const [checks, setChecks] = useState<Record<string, boolean>>({
    [viewChecks[0]]: true,
    [viewChecks[1]]: false,
  });
  const [density, setDensity] = useState<Density>(densities[1]);

  const menus: readonly BarMenu[] = [
    {
      name: "View",
      rows: () => (
        <MenuGroup>
          <MenuLabel>Show</MenuLabel>
          {viewChecks.map((name) => (
            <MenuCheck
              key={name}
              checked={checks[name] ?? false}
              onCheckedChange={(isOn) =>
                setChecks((current) => ({ ...current, [name]: isOn }))
              }>
              {name}
            </MenuCheck>
          ))}
        </MenuGroup>
      ),
    },
    {
      name: "Layout",
      rows: () => (
        <MenuGroup>
          <MenuLabel>Density</MenuLabel>
          <MenuRadioGroup
            value={density}
            onValueChange={(value) =>
              setDensity(densities.find((entry) => entry === value) ?? density)
            }>
            {densities.map((entry) => (
              <MenuRadioItem key={entry} value={entry}>
                {entry}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuGroup>
      ),
    },
  ];

  const readout = [
    ...viewChecks.map((name) => ({
      label: name,
      value: checks[name] ? "On" : "Off",
    })),
    { label: "Density", value: density },
  ];

  return (
    <Section
      id="choices"
      title="Choices"
      text="A menu of the bar can hold rows that turn a thing on or off, and rows that choose one of several. Open a menu and change its rows."
      head={<Readouts items={readout} className="mt-7" />}>
      <ul className="dash-between">
        {choiceExamples.map((example) => (
          <Row
            key={example.key}
            width="panel"
            name={example.name}
            description={example.description}
            code={example.code}>
            <MenuBarShown
              label="Board"
              held={example.key === "checks" ? "View" : "Layout"}
              box={example.box}
              menus={menus}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
