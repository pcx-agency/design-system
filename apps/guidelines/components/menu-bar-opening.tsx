"use client";

import { menuBarMeasures as measures } from "@pcx.agency/design-system/measures/menu-bar";

import { boxes } from "./menu-bar-data";
import { editMenu, fileMenu, helpMenu } from "./menu-bar-rows";
import { MenuBarShown } from "./menu-bar-shown";
import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const { parts, trigger, gap, motion } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Trigger", detail: `${trigger.height}px` },
  { term: "Gap", detail: `${gap}px` },
  { term: "Motion", detail: `${motion}ms` },
];

// The figure holds the bar of the studio's tool with its File menu open under its first
// trigger, alone in the middle of its guides. The menu shows its three first rows, so the
// figure stands on its four points with room around it. The bar is live and opens the same menus.
export const MenuBarOpening = function MenuBarOpening() {
  return (
    <Opening
      title="Menu bar"
      lead="A row of menus, as a desktop tool has at its top. Each word opens a menu under it, and once one is open the pointer on another word opens that one."
      facts={facts}
      figure={
        <PartFigure caption="The File menu of a tool, held open">
          <MenuBarShown
            label="Project"
            held="File"
            box={boxes.figure}
            menus={[fileMenu({ hasArchive: false }), editMenu(), helpMenu()]}
          />
        </PartFigure>
      }
    />
  );
};
