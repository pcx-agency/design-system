"use client";

import { LayerHeld, stayInside } from "./layer-held";
import { navigationMenuPanels } from "./navigation-menu-data";
import { NavigationMenuExample } from "./navigation-menu-example";

// The panel the picture holds open: the short one, so it fits the height of the box.
const held = navigationMenuPanels.at(-1)?.key ?? null;

// The box is the window of the picture. It clips, so the popup takes it for the edge it must
// keep inside, and stays 8 pixels from it as it does in a real window. The box is 408 pixels
// wide: the trigger of the open panel starts 78 pixels in, the popup is 322 wide with its
// border, and 8 pixels stay clear. Where the page gives the box less, the popup slides along
// its trigger, and on a phone it is as wide as the box allows. The box is 192 tall: the bar
// of 40, 8 under it, and the popup of 130. On a phone a line of the popup may wrap, so it is
// up to 150 tall, and the box is 208. On the smallest phones both lines wrap, so the popup is
// 170 tall, and the box is 224. The height of the popup is capped by the room the window has,
// so both caps are lifted here.
const classesForBox =
  "h-52 w-102 max-compact:h-56 phone:h-48 overflow-clip [&_[data-slot=navigation-menu-content]]:max-h-none [&_[data-slot=navigation-menu-popup]]:max-h-none";

// The menu held open for a picture: its popup is drawn into the box, and keeps inside it, so it
// never covers the page. The box is inert, so the picture takes no focus, no press and no
// place in the outline of the page, and the value is fixed, so nothing in it closes or changes.
export const NavigationMenuHeld = function NavigationMenuHeld() {
  return (
    <LayerHeld className={classesForBox}>
      {(container) => (
        <NavigationMenuExample
          label="Sample, held open"
          value={held}
          container={container}
          collisionAvoidance={stayInside}
          hasPlainLink={false}
        />
      )}
    </LayerHeld>
  );
};
