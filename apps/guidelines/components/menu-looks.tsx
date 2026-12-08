"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { useState } from "react";

import { menuLooks, projectLast, projectRows } from "./menu-data";
import { inWords } from "./opening-facts";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";

// The menu of a project, opened from each look of the Button. The trigger is the Button
// itself, through `render`, so it keeps its own styles, and its expanded state shows while the
// menu is open. The last row chosen is read out beside the rows.
export const MenuLooks = function MenuLooks() {
  const [chosen, setChosen] = useState<string>(readoutWords.none);

  return (
    <Section
      id="looks"
      title="Looks"
      text={`The menu of a project, opened from each of the ${inWords(menuLooks.length).toLowerCase()} looks of the Button. Open one and choose a row.`}
      head={
        <Readout label={readoutWords.row} className="mt-7">
          {chosen}
        </Readout>
      }>
      <ul className="dash-between">
        {menuLooks.map((look) => (
          <Row
            key={look.key}
            width="large"
            name={look.name}
            description={look.description}
            code={look.code}>
            <Menu>
              <MenuTrigger
                render={<Button variant={look.key} className="w-full" />}>
                Project
              </MenuTrigger>
              <MenuContent className="w-56">
                {projectRows.map((row) => (
                  <MenuItem
                    key={row.name}
                    aria-keyshortcuts={row.keysNamed}
                    onClick={() => setChosen(row.name)}>
                    {row.name}
                    {row.keys === undefined ? null : (
                      <MenuShortcut>{row.keys}</MenuShortcut>
                    )}
                  </MenuItem>
                ))}
                <MenuSeparator />
                <MenuItem onClick={() => setChosen(projectLast)}>
                  {projectLast}
                </MenuItem>
              </MenuContent>
            </Menu>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
