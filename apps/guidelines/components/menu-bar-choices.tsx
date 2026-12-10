"use client";

import { DensityDots, useChoicesForBoard, ViewChecks } from "./board-choices";
import { choiceExamples } from "./menu-bar-data";
import { MenuBarShown } from "./menu-bar-shown";
import type { BarMenu } from "./menu-bar-shown";
import { Readouts } from "./readout";
import { Row } from "./row";
import { Section } from "./section";

// Rows that are on or off, and rows of which one is on, each menu shown open under its trigger.
// Both menus stand in one bar, so the two rows of the section show the same triggers. The menu
// stays open when a row is chosen, so several can be changed in one visit. The picture shows
// the state too, and the state is read out beside the rows.
export const MenuBarChoices = function MenuBarChoices() {
  const { checks, density, readout, check, chooseDensity } =
    useChoicesForBoard();

  const menus: readonly BarMenu[] = [
    {
      name: "View",
      rows: () => <ViewChecks checks={checks} onCheck={check} />,
    },
    {
      name: "Layout",
      rows: () => <DensityDots density={density} onDensity={chooseDensity} />,
    },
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
