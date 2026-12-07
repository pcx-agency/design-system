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
import { Section } from "./section";

const actions = ["Rename", "Duplicate", "Move to folder", "Archive"];

// The basic menu, opened from each look of the Button. The trigger is the Button itself,
// through `render`, so it keeps its own styles, and its expanded state shows while the menu
// is open. The last row chosen is read out beside the cells.
export const MenuLooks = function MenuLooks() {
  const [chosen, setChosen] = useState("None yet");

  return (
    <Section
      id="menu"
      title="Menu"
      text={`The same menu, opened from each of the ${inWords(buttonLooks.length).toLowerCase()} looks of the Button. Open one and choose a row.`}
      isFlush
      head={
        <div className="mt-7 dash-top pt-6" aria-live="polite">
          <p className="label">Last row chosen</p>
          <p className="mt-2 text-heading text-ink">{chosen}</p>
        </div>
      }>
      <ul className="flex grow flex-col justify-center dash-between px-frame-padding py-14 max-tablet:py-9">
        {buttonLooks.map((look) => (
          <li
            key={look.key}
            className="grid grid-cols-[144px_minmax(0,1fr)] items-center gap-x-8 gap-y-3 py-6 first:pt-0 last:pb-0 max-narrow:grid-cols-1">
            <div className="flex">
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
            </div>
            <p className="text-small text-muted-ink">{look.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
};
