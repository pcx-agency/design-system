"use client";

import {
  MenuItem,
  MenuShortcut,
} from "@pcx-agency/design-system/components/menu";
import { menuMeasures as measures } from "@pcx-agency/design-system/measures/menu";

import { projectPointed, projectRows } from "./menu-data";
import { MenuShown } from "./menu-shown";
import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const { parts, row, panel, motion } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Row", detail: `${row.height}px` },
  { term: "Panel", detail: `${panel.minimumWidth}px` },
  { term: "Motion", detail: `${motion}ms` },
];

// The field of the row under the pointer, held on in the picture, so the figure shows it.
const pointed =
  "bg-electric-blue-fill text-electric-blue-fill-ink [&_svg]:text-electric-blue-fill-ink";

// The figure holds the menu of a project open under its trigger, alone in the middle of its
// guides, with the pointer on a row. The trigger is live and opens the same menu.
export const MenuOpening = function MenuOpening() {
  return (
    <Opening
      title="Menu"
      lead="A panel of actions that opens from any element, such as a button. The row under the pointer or the keyboard takes a solid field in Electric Blue, the color of what is active."
      facts={facts}
      figure={
        <PartFigure caption="The menu of a project, held open">
          <MenuShown trigger="Project" box="h-[170px] w-56">
            {(container) =>
              projectRows.map((entry) => (
                <MenuItem
                  key={entry.name}
                  aria-keyshortcuts={entry.keysNamed}
                  className={
                    container && entry.name === projectPointed ? pointed : ""
                  }>
                  {entry.name}
                  {entry.keys === undefined ? null : (
                    <MenuShortcut>{entry.keys}</MenuShortcut>
                  )}
                </MenuItem>
              ))
            }
          </MenuShown>
        </PartFigure>
      }
    />
  );
};
