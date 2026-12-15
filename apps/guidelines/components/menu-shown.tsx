"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import type { ButtonProps } from "@pcx.agency/design-system/components/button";
import {
  Menu,
  MenuContent,
  MenuTrigger,
} from "@pcx.agency/design-system/components/menu";
import { useState } from "react";
import type { ReactNode } from "react";

import { LayerHeld, stayInPlace } from "./layer-held";

type Look = NonNullable<ButtonProps["variant"]>;

// What each look of the Button keeps while its menu is open, held on while the picture of the
// open menu stands under it: the wash it takes under the pointer, as the Button gives it on
// `aria-expanded`. A filled button and a link keep their look at rest.
const triggerOpen: Record<Look, string> = {
  default: "",
  secondary: "bg-(color:--button-ink)/strong",
  outline: "bg-(color:--button-ink)/quiet",
  ghost: "bg-(color:--button-ink)/quiet",
  link: "",
};

// The field of the row under the pointer, held on in a picture, so a menu shows it without a
// pointer: the field the Menu gives a highlighted row.
export const rowPointed =
  "bg-electric-blue-fill text-electric-blue-fill-ink [&_svg]:text-electric-blue-fill-ink";

type PropsForMenuShown = {
  // The words of the trigger.
  trigger: string;
  // The size of the box: the trigger, the 8 pixels between it and its panel, and the panel. The
  // Menu's measures set them, so a change to them changes these.
  box: string;
  // The width of the panel, as classes, the same for the picture and the live panel.
  panel?: string;
  // The look and the color of the trigger: the outline in the ink unless a row shows another.
  look?: Pick<ButtonProps, "variant" | "color">;
  isDisabled?: boolean;
  // True to show the trigger alone and closed, with no picture of its panel: the menu opens
  // only on a press.
  isClosed?: boolean;
  // The classes that hold the trigger in a state, so a picture shows it without the keyboard.
  held?: string;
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
  look = { variant: "outline", color: "ink" },
  isDisabled = false,
  isClosed = false,
  held = "",
  children,
}: PropsForMenuShown) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPictured, setIsPictured] = useState(true);
  const isHeld = isPictured && !isDisabled && !isClosed;
  const wash = triggerOpen[look.variant ?? "default"];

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
          render={
            <Button
              {...look}
              size="small"
              className={`${isHeld ? wash : ""} ${held}`}
            />
          }>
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
