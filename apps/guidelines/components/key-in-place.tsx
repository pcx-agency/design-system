"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Hint,
  HintContent,
  HintTrigger,
} from "@pcx.agency/design-system/components/hint";
import { IconCheck } from "@pcx.agency/design-system/components/icons";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuShortcut,
  MenuTrigger,
} from "@pcx.agency/design-system/components/menu";

import { shortcutPlaces, shortcutNames } from "./key-data";
import { ShortcutKeys } from "./key-shortcut";
import { LayerHeld, stayInPlace } from "./layer-held";
import { Row } from "./row";
import { Section } from "./section";

const { hint, menu } = shortcutPlaces;

// The hint of a button with only an icon, held open: its words, then the keys of the shortcut
// on the dark field of the hint. The key is 24 pixels tall and the hint 32, so the keys take
// back the 2 pixels of room above and under them and the hint keeps its height.
const HintPicture = function HintPicture() {
  return (
    <LayerHeld className="flex h-24 w-64 items-end justify-center">
      {(container) => (
        <Hint open>
          <HintTrigger
            render={
              <Button
                variant="outline"
                color="ink"
                size="icon"
                aria-label={hint.name}
              />
            }>
            <IconCheck />
          </HintTrigger>
          <HintContent
            container={container}
            collisionAvoidance={stayInPlace}
            className="flex items-center gap-3">
            {hint.name}
            <ShortcutKeys shortcut={hint} className="-my-0.5" />
          </HintContent>
        </Hint>
      )}
    </LayerHeld>
  );
};

// A menu held open, whose rows end in their keys. The shortcut of a row is hidden from a screen
// reader by the Menu, so each row names its keys with `aria-keyshortcuts`. The box is the
// panel: three rows of 40 pixels, 4 pixels of padding at each side and the line, 130 in all.
// The unseen anchor stands 8 pixels above the box, the room the Menu keeps from its trigger,
// so the panel starts at the top of the box. The first row is held as the keyboard leaves it,
// so the keys show the letters of the highlighted row.
const MenuPicture = function MenuPicture() {
  return (
    <LayerHeld className="h-[130px] w-64 contain-paint">
      {(container) => (
        <Menu open modal={false}>
          <MenuTrigger
            nativeButton={false}
            render={<span className="absolute -top-2 left-0 size-0" />}
          />
          <MenuContent
            container={container}
            collisionAvoidance={stayInPlace}
            className="max-h-none w-64">
            {menu.map((shortcut, index) => (
              <MenuItem
                key={shortcut.id}
                data-highlighted={index === 0 ? "" : undefined}
                aria-keyshortcuts={shortcutNames(shortcut)}>
                {shortcut.name}
                <MenuShortcut>
                  <ShortcutKeys shortcut={shortcut} />
                </MenuShortcut>
              </MenuItem>
            ))}
          </MenuContent>
        </Menu>
      )}
    </LayerHeld>
  );
};

// The two places the keys of a shortcut stand beside words: in a hint on a button, and at the
// end of a row of a menu. Both are pictures of the layer held open.
export const KeyInPlace = function KeyInPlace() {
  return (
    <Section
      id="in-place"
      title="In place"
      text="A key takes its place inside a hint and inside a row of a menu. There it takes the letters of the field it stands on.">
      <ul className="dash-between">
        <Row
          width="panel"
          name="In a hint"
          description="The hint of a button with only an icon names the button and then shows its keys. The line and the letters take the ground, so the keys read on the dark field of the hint."
          code="HintContent"
          isPicture>
          <HintPicture />
        </Row>
        <Row
          width="panel"
          name="In a menu"
          description="A row of a menu ends in the keys of its action, beside its words. Under the keyboard the row takes a solid field, and the keys take the letters of that field too."
          code="MenuShortcut"
          isPicture>
          <MenuPicture />
        </Row>
      </ul>
    </Section>
  );
};
