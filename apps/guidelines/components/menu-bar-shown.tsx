"use client";

import { Menu } from "@pcx.agency/design-system/components/menu";
import {
  MenuBar,
  MenuBarContent,
  MenuBarTrigger,
} from "@pcx.agency/design-system/components/menu-bar";
import { useRef, useState } from "react";
import type { ReactNode } from "react";

import { LayerHeld, stayInPlace } from "./layer-held";
import { narrowPanel } from "./menu-bar-data";

// The wash a trigger keeps while its menu is open, held on while the picture of the open menu
// stands under it.
const triggerOpen = "bg-ink/quiet";

export type BarMenu = {
  // The word of the trigger.
  name: string;
  // The rows of the menu. The picture gives the box, where an inner panel held open stands.
  rows: (container?: HTMLElement) => ReactNode;
  // The width of the panel, as classes, the same for the picture and the live panel.
  panel?: string;
  isDisabled?: boolean;
  // Classes that hold the trigger in a state, so it shows without a pointer.
  look?: string;
};

type MenuBarShownProps = {
  // The name of the bar for a screen reader.
  label: string;
  menus: readonly BarMenu[];
  // The name of the menu a picture holds open under the bar. Left out, the bar stands alone.
  held?: string;
  // The size of the box: the bar, the 8 pixels under it, and the panel.
  box: string;
};

// A menu bar, shown with one of its menus open, as the Menu page shows its panels. While every
// menu is closed, a picture of the held panel stands under its trigger, in the very place the
// panel opens: the picture is a second bar that can't be seen, whose trigger the panel stands
// on. The bar itself is live: a press opens a menu over the picture, and the picture goes once
// that panel stands, so the rows never blink. The picture is inert and takes no press.
export const MenuBarShown = function MenuBarShown({
  label,
  menus,
  held,
  box,
}: MenuBarShownProps) {
  const [isPictured, setIsPictured] = useState(true);
  const namesOpen = useRef<string[]>([]);
  const isHeld = held !== undefined && isPictured;

  const change = function change(name: string, isOpen: boolean) {
    namesOpen.current = isOpen
      ? [...namesOpen.current.filter((entry) => entry !== name), name]
      : namesOpen.current.filter((entry) => entry !== name);
    if (namesOpen.current.length === 0) {
      setIsPictured(true);
    }
  };

  return (
    <div className={`relative max-w-full ${box}`}>
      <MenuBar label={label}>
        {menus.map((menu) => (
          <Menu
            key={menu.name}
            onOpenChange={(isOpen) => change(menu.name, isOpen)}
            onOpenChangeComplete={(isOpen) => {
              if (isOpen) {
                setIsPictured(false);
              }
            }}>
            <MenuBarTrigger
              disabled={menu.isDisabled}
              className={
                isHeld && menu.name === held ? triggerOpen : (menu.look ?? "")
              }>
              {menu.name}
            </MenuBarTrigger>
            <MenuBarContent className={menu.panel ?? narrowPanel}>
              {menu.rows()}
            </MenuBarContent>
          </Menu>
        ))}
      </MenuBar>
      {isHeld ? (
        <div className="pointer-events-none absolute inset-0">
          <LayerHeld className="size-full">
            {(container) => (
              <MenuBar label={label} modal={false} className="invisible">
                {menus.map((menu) => (
                  <Menu key={menu.name} open={menu.name === held}>
                    <MenuBarTrigger>{menu.name}</MenuBarTrigger>
                    <MenuBarContent
                      container={container}
                      collisionAvoidance={stayInPlace}
                      className={`max-h-none ${menu.panel ?? narrowPanel}`}>
                      {menu.rows(container)}
                    </MenuBarContent>
                  </Menu>
                ))}
              </MenuBar>
            )}
          </LayerHeld>
        </div>
      ) : null}
    </div>
  );
};
