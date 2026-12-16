import { contextMenuMeasures as measures } from "@pcx.agency/design-system/measures/context-menu";
import { Fragment } from "react";

import { ContextMenuHeld } from "./context-menu-held";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const { parts, panel, longPress, motion } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Panel", detail: `${panel.minimumWidth}px` },
  { term: "Long press", detail: `${longPress}ms` },
  { term: "Motion", detail: `${motion}ms` },
];

// The figure holds the menu of a page open, alone in the middle of its guides, as a picture.
// Base UI makes a context menu modal, so the picture holds a Menu, whose rows are the same.
export const ContextMenuOpening = function ContextMenuOpening() {
  return (
    <Opening
      title="Context menu"
      lead={
        <Fragment>
          <Highlight>The menu of a pointer</Highlight>. It opens where a person
          right-clicks, or presses and holds on a touch screen, and its rows are
          the rows of the Menu.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The menu of a page, open">
          <ContextMenuHeld kind="actions" />
        </PartFigure>
      }
    />
  );
};
