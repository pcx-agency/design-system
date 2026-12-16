import { drawerMeasures as measures } from "@pcx.agency/design-system/measures/drawer";
import { Fragment } from "react";

import { DrawerHeld } from "./drawer-held";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Handle", detail: `${measures.handle.width}px` },
  { term: "Padding", detail: `${measures.padding}px` },
  { term: "Motion", detail: `${measures.slide}ms` },
];

export const DrawerOpening = function DrawerOpening() {
  return (
    <Opening
      title="Drawer"
      lead={
        <Fragment>
          A surface that comes in from an edge of the window and{" "}
          <Highlight>follows the finger</Highlight>. A swipe toward its edge
          closes it, and so do Escape, a press on the scrim and the close button
          in its footer.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The drawer, open in a window" isTight>
          <DrawerHeld box="h-70 w-lg max-phone:h-86.5" headingLevel={2} />
        </PartFigure>
      }
    />
  );
};
