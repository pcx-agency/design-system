"use client";

import {
  MenuItem,
  MenuSeparator,
} from "@pcx-agency/design-system/components/menu";
import { Fragment } from "react";

import { menuDisabled, reviewLast, reviewRows } from "./menu-data";
import { MenuShown } from "./menu-shown";
import { Row } from "./row";
import { Section } from "./section";

// The size of the box of the menu: the trigger, 8 pixels, and a panel of three rows of 40
// pixels, a line of nine, and 10 of padding and line. A disabled trigger opens nothing, so its
// box is the trigger alone.
const boxes = {
  row: "h-[179px] w-56",
  trigger: "h-8 w-56",
};

// A row that can't be used is half as strong and takes no pointer. The arrow keys still reach
// it, as Base UI moves them, and Enter does nothing on it.
// A trigger that can't be used never opens its menu.
export const MenuDisabled = function MenuDisabled() {
  return (
    <Section
      id="disabled"
      title="Disabled"
      text="A row that can't be used right now stays in the list, half as strong, so the menu keeps its shape. A whole menu turns off at its trigger.">
      <ul className="dash-between">
        {menuDisabled.map((example) => {
          const isTrigger = example.key === "trigger";
          return (
            <Row
              key={example.key}
              width="panel"
              name={example.name}
              description={example.description}
              code={example.code}>
              <MenuShown
                trigger="Page"
                box={isTrigger ? boxes.trigger : boxes.row}
                isDisabled={isTrigger}>
                {() => (
                  <Fragment>
                    {reviewRows.map((row) => (
                      <MenuItem key={row}>{row}</MenuItem>
                    ))}
                    <MenuSeparator />
                    <MenuItem disabled>{reviewLast}</MenuItem>
                  </Fragment>
                )}
              </MenuShown>
            </Row>
          );
        })}
      </ul>
    </Section>
  );
};
