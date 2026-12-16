"use client";

import { MenuItem } from "@pcx.agency/design-system/components/menu";
import { menuMeasures as measures } from "@pcx.agency/design-system/measures/menu";
import { Fragment } from "react";

import { projectPointed, projectRows } from "./menu-data";
import { MenuKeys } from "./menu-keys";
import { MenuShown, rowPointed } from "./menu-shown";
import { Highlight, Opening, PartFigure } from "./opening";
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

// The figure holds the menu of a project open under its trigger, alone in the middle of its
// guides, with the pointer on a row. The trigger is live and opens the same menu.
export const MenuOpening = function MenuOpening() {
  return (
    <Opening
      title="Menu"
      lead={
        <Fragment>
          <Highlight>A panel of actions</Highlight> that opens from any element,
          such as a button. The row under the pointer or the keyboard takes a
          solid field in Electric Blue, the color of what is active.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The menu of a project, open">
          <MenuShown trigger="Project" box="h-42.5 w-56">
            {(container) =>
              projectRows.map((entry) => (
                <MenuItem
                  key={entry.name}
                  aria-keyshortcuts={entry.keysNamed}
                  className={
                    container && entry.name === projectPointed ? rowPointed : ""
                  }>
                  {entry.name}
                  {entry.keys === undefined ? null : (
                    <MenuKeys keys={entry.keys} />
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
