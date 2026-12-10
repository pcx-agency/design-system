"use client";

import { DensityDots, useChoicesForBoard, ViewChecks } from "./board-choices";
import { menuChoices } from "./menu-data";
import { MenuShown } from "./menu-shown";
import { Readouts } from "./readout";
import { Row } from "./row";
import { Section } from "./section";

// The size of each box: the trigger, 8 pixels, and a panel of a label of 32 pixels, rows of
// 40, and 10 of padding and line.
const boxes = {
  checks: "h-[162px] w-56",
  dots: "h-[202px] w-56",
};

// Rows that are on or off, and rows of which one is on, each menu shown open under its
// trigger. The menu stays open when a row is chosen, so several can be changed in one visit.
// The picture shows the state too, and the state is read out beside the rows.
export const MenuChoices = function MenuChoices() {
  const { checks, density, readout, check, chooseDensity } =
    useChoicesForBoard();

  return (
    <Section
      id="choices"
      title="Choices"
      text="A row with a check turns one thing on or off, and rows with a dot choose one of several. Open a menu and change its rows."
      head={<Readouts items={readout} className="mt-7" />}>
      <ul className="dash-between">
        {menuChoices.map((example) => (
          <Row
            key={example.key}
            width="panel"
            name={example.name}
            description={example.description}
            code={example.code}>
            {example.key === "checks" ? (
              <MenuShown trigger="View" box={boxes.checks}>
                {() => <ViewChecks checks={checks} onCheck={check} />}
              </MenuShown>
            ) : (
              <MenuShown trigger="Layout" box={boxes.dots}>
                {() => (
                  <DensityDots density={density} onDensity={chooseDensity} />
                )}
              </MenuShown>
            )}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
