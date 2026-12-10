import { navigationMenuMeasures as measures } from "@pcx-agency/design-system/measures/navigation-menu";

import { NavigationMenuHeld } from "./navigation-menu-held";
import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const { parts, item, panel, motion } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Item", detail: `${item.height}px` },
  { term: "Panel", detail: `${panel.width}px` },
  { term: "Motion", detail: `${motion}ms` },
];

export const NavigationMenuOpening = function NavigationMenuOpening() {
  return (
    <Opening
      title="Navigation menu"
      lead="A bar of links and triggers for the main pages of a website. Each trigger opens the same panel, drawn as the panel of the Menu, and it follows the size of its links as it moves from one trigger to the next."
      facts={facts}
      figure={
        // On a phone the box is 208 pixels tall, and 224 on the smallest, with 24 above and
        // under it, so the stage takes 280 and 296, and the guides keep the room they have on a
        // wide screen.
        <PartFigure
          caption="The menu held open on its guides"
          phoneSize="max-phone:h-70 max-compact:h-74">
          <NavigationMenuHeld />
        </PartFigure>
      }
    />
  );
};
