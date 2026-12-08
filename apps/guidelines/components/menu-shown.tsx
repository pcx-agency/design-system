"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import type { ButtonProps } from "@pcx-agency/design-system/components/button";
import {
  Menu,
  MenuContent,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { useState } from "react";
import type { ReactNode } from "react";

import { LayerHeld, stayInPlace } from "./layer-held";

// The wash an outline button keeps while its menu is open, held on while the picture of the
// open menu stands under it.
const triggerOpen = "bg-(color:--button-ink)/10";

type PropsForMenuShown = {
  // The words of the trigger.
  trigger: string;
  // The size of the box: the trigger, the 8 pixels between it and its panel, and the panel. The
  // Menu's measures set them, so a change to them changes these.
  box: string;
  // The width of the panel, as classes, the same for the picture and the live panel.
  panel?: string;
  isDisabled?: boolean;
  // The rows of the menu. The picture gives the box, where an inner panel held open stands.
  children: (container?: HTMLElement) => ReactNode;
};

// A menu on its trigger, shown open, as the Context menu page shows its panels. While the
// menu is closed, a picture of its panel stands under the trigger, in the very place the
// panel opens. The trigger is live: a press opens the menu itself over the picture, and the
// picture goes once the panel stands, so the rows never blink. The picture is inert, and a
// press on it passes through, so only the live panel takes the pointer and the keyboard.
export const MenuShown = function MenuShown({
  trigger,
  box,
  panel = "w-56",
  isDisabled = false,
  children,
}: PropsForMenuShown) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPictured, setIsPictured] = useState(true);
  const isHeld = isPictured && !isDisabled;
  const look: Pick<ButtonProps, "variant" | "color" | "size"> = {
    variant: "outline",
    color: "ink",
    size: "small",
  };

  return (
    <div className={`relative max-w-full ${box}`}>
      <Menu
        open={isOpen}
        onOpenChange={(next) => {
          setIsOpen(next);
          if (!next) {
            setIsPictured(true);
          }
        }}
        onOpenChangeComplete={(next) => {
          if (next) {
            setIsPictured(false);
          }
        }}>
        <MenuTrigger
          disabled={isDisabled}
          render={<Button {...look} className={isHeld ? triggerOpen : ""} />}>
          {trigger}
        </MenuTrigger>
        <MenuContent className={panel}>{children()}</MenuContent>
      </Menu>
      {isHeld ? (
        <div className="pointer-events-none absolute inset-0">
          <LayerHeld className="size-full">
            {(container) => (
              <Menu open modal={false}>
                {/* An unseen anchor as tall as the trigger, where the trigger stands. */}
                <MenuTrigger
                  nativeButton={false}
                  render={<span className="absolute top-0 left-0 h-8 w-0" />}
                />
                <MenuContent
                  container={container}
                  collisionAvoidance={stayInPlace}
                  className={`max-h-none ${panel}`}>
                  {children(container)}
                </MenuContent>
              </Menu>
            )}
          </LayerHeld>
        </div>
      ) : null}
    </div>
  );
};
