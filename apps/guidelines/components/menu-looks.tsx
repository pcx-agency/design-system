"use client";

import {
  MenuItem,
  MenuSeparator,
  MenuShortcut,
} from "@pcx-agency/design-system/components/menu";
import { Fragment, useState } from "react";

import { menuLooks, projectLast, projectRows } from "./menu-data";
import { MenuShown } from "./menu-shown";
import { inWords } from "./opening-facts";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";

// The size of the box of each menu: the trigger of 32 pixels, 8 pixels, and a panel of three
// rows of 40 pixels, a line of nine, a fourth row, and 10 of padding and line. The Menu's
// measures set them, so a change to them changes this.
const box = "h-[219px] w-56";

// The menu of a project under each look of the Button, held open beside its words, as the
// figure holds it. The trigger is the Button itself, through `render`, so it keeps its own
// styles and the wash it keeps while its menu is open. It is live: a press opens the menu over
// its picture, and the last row chosen is read out beside the rows.
export const MenuLooks = function MenuLooks() {
  const [chosen, setChosen] = useState<string>(readoutWords.none);

  return (
    <Section
      id="looks"
      title="Looks"
      text={`The menu of a project, held open under each of the ${inWords(menuLooks.length).toLowerCase()} looks of the Button. Press one to open it and choose a row.`}
      head={
        <Readout label={readoutWords.row} className="mt-7">
          {chosen}
        </Readout>
      }>
      <ul className="dash-between">
        {menuLooks.map((look) => (
          <Row
            key={look.key}
            width="panel"
            name={look.name}
            description={look.description}
            // The code of a look is the render of the Button, longer than a line of a phone.
            code={look.code}
            isCodeWrapping>
            <MenuShown trigger="Project" box={box} look={{ variant: look.key }}>
              {() => (
                <Fragment>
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
                </Fragment>
              )}
            </MenuShown>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
