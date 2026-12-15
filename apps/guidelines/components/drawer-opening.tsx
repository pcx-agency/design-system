import { drawerMeasures as measures } from "@pcx.agency/design-system/measures/drawer";

import { DrawerHeld } from "./drawer-held";
import { Opening, PartFigure } from "./opening";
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
      lead="A surface that comes in from an edge of the window and follows the finger. A swipe toward its edge closes it, and so do Escape, a press on the scrim and the close button in its footer."
      facts={facts}
      figure={
        <PartFigure
          caption="The drawer, held open in a window"
          isTight
          size="h-76"
          phoneSize="max-phone:h-[370px]">
          <DrawerHeld box="h-70 w-lg max-phone:h-[346px]" headingLevel={2} />
        </PartFigure>
      }
    />
  );
};
