"use client";

import {
  MenuItem,
  MenuSeparator,
} from "@pcx.agency/design-system/components/menu";
import { Fragment, useState } from "react";

import { menuLooks, projectLast, projectRows } from "./menu-data";
import { MenuKeys } from "./menu-keys";
import { MenuShown } from "./menu-shown";
import { inWords } from "./opening-facts";
import { Readouts } from "./readout";
import { readoutWords } from "./readout-words";
import { Section } from "./section";
import { StagePoints } from "./stage-points";

// The size of the box of each menu held open: the trigger of 32 pixels, 8 pixels, and a panel
// of three rows of 40 pixels, a line of 10, a fourth row, and 10 of padding and line, as wide
// as the panel. The Menu's measures set them, so a change to them changes this.
const box = "h-[220px] w-56";

// Five cells: one column on a phone, then two with the last across both, then three over two
// on a wide screen, a third and a half of twelve columns, so no cell stands empty. The
// hairlines between them are the field under the cells, showing through the gaps.
const cells =
  "grid grid-cols-1 gap-px bg-line phone:grid-cols-2 wide:grid-cols-12";
const spans = [
  "wide:col-span-4",
  "wide:col-span-4",
  "wide:col-span-4",
  "wide:col-span-6",
  "phone:col-span-2 wide:col-span-6",
];

// The menu of a project on a trigger in each look of the Button, one cell for each. Each
// menu stands open on its dashed guides, as a specimen, with its use as the caption. Each
// trigger is the Button itself, through `render`, so it keeps its own styles and the wash it
// keeps while its menu is open. Each is live: a press opens its menu, and the last row chosen
// is read out under the cells.
export const MenuLooks = function MenuLooks() {
  const [chosen, setChosen] = useState<string>(readoutWords.none);

  const rows = (
    <Fragment>
      {projectRows.map((row) => (
        <MenuItem
          key={row.name}
          aria-keyshortcuts={row.keysNamed}
          onClick={() => setChosen(row.name)}>
          {row.name}
          {row.keys === undefined ? null : <MenuKeys keys={row.keys} />}
        </MenuItem>
      ))}
      <MenuSeparator />
      <MenuItem onClick={() => setChosen(projectLast)}>{projectLast}</MenuItem>
    </Fragment>
  );

  return (
    <Section
      id="looks"
      title="Looks"
      text={`The menu of a project on a trigger in each of the ${inWords(menuLooks.length).toLowerCase()} looks of the Button, each held open. Press any trigger to open its menu and choose a row.`}
      isFlush>
      <ul className={cells}>
        {menuLooks.map((look, index) => (
          <li key={look.key} className={`bg-ground ${spans[index] ?? ""}`}>
            <figure className="flex h-full flex-col">
              {/* The guides run out to the edges of the cell, which clips them. */}
              <div className="relative flex grow items-center justify-center overflow-clip px-4 py-10">
                <div className="guides w-fit max-w-full p-6">
                  <MenuShown
                    trigger={look.name}
                    box={box}
                    look={{ variant: look.key }}>
                    {() => rows}
                  </MenuShown>
                  <StagePoints />
                </div>
              </div>
              <figcaption className="px-6 pb-10 text-center label text-balance">
                {look.description}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="px-frame-padding pb-14">
        <Readouts
          layout="beside"
          items={[{ label: readoutWords.row, value: chosen }]}
        />
      </div>
    </Section>
  );
};
