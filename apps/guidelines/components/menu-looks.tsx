"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { useState } from "react";

import { buttonLooks } from "./button-data";
import { inWords } from "./opening-facts";
import { Readout } from "./readout";
import { Row } from "./row";
import { Section } from "./section";

const actions = ["Rename", "Duplicate", "Move to folder", "Archive"];

// The basic menu, opened from each look of the Button. The trigger is the Button itself,
// through `render`, so it keeps its own styles, and its expanded state shows while the menu
// is open. The last row chosen is read out beside the cells.
export const MenuLooks = function MenuLooks() {
  const [chosen, setChosen] = useState("None yet");

  return (
    <Section
      id="looks"
      title="Looks"
      text={`The same menu, opened from each of the ${inWords(buttonLooks.length).toLowerCase()} looks of the Button. Open one and choose a row.`}
      isFlush
      head={
        <Readout label="Last row chosen" className="mt-7">
          {chosen}
        </Readout>
      }>
      <ul className="flex grow flex-col justify-center dash-between px-frame-padding py-14 max-tablet:py-9">
        {buttonLooks.map((look) => (
          <Row key={look.key} width="large" description={look.description}>
            <Menu>
              <MenuTrigger render={<Button variant={look.key} />}>
                {look.name}
              </MenuTrigger>
              <MenuContent>
                {actions.map((action) => (
                  <MenuItem key={action} onClick={() => setChosen(action)}>
                    {action}
                  </MenuItem>
                ))}
              </MenuContent>
            </Menu>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
