"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { MenuContent } from "./menu.tsx";
import type { MenuContentProps } from "./menu.tsx";

// A row of menus on Base UI, as a desktop tool has at its top: the bar holds the menus, each
// menu is the `Menu` of the Menu part with a `MenuBarTrigger` and a `MenuBarContent` inside it,
// and the rows inside are the Menu's own (`MenuItem`, `MenuCheck`, `MenuRadioGroup`,
// `MenuInner` and the rest). Base UI's `Menu` takes the menu bar from its context, so the Menu
// works inside the bar unchanged. Once one menu is open, the pointer on another trigger opens
// that one, and the arrow keys move between the menus.

export type MenuBarProps = ClassNamed<
  Omit<MenubarPrimitive.Props, "aria-label" | "aria-labelledby">
> & {
  // The name of the bar for a screen reader, such as "Project". A bar needs one.
  label: string;
};

// The bar. It has no frame and no fill: its triggers stand in a row with 4 pixels between them,
// and the row wraps onto a second line where it has no room, so it never scrolls the page. On
// a phone a menu bar belongs in a Sheet or in one Menu. A menu is modal by default, as Base UI
// has it: while one is open the page behind it takes no press and no scroll, and the bar stays
// within reach. A caller whose bar sits inside an area that scrolls passes `modal={false}`.
export const MenuBar = function MenuBar({
  label,
  className,
  ...props
}: MenuBarProps) {
  return (
    <MenubarPrimitive
      data-slot="menu-bar"
      aria-label={label}
      className={classNames("flex flex-wrap items-center gap-1", className)}
      {...props}
    />
  );
};

// What a trigger shares with the bar around it: 40 pixels tall, the small style at the
// semi-bold weight in the ink, a wash of the ink under the pointer and while its menu is open
// (Base UI writes `data-popup-open`), and the Button's press, focus and disabled look.
const classesForTrigger = classNames(
  buttonClasses.touch,
  "inline-flex h-10 shrink-0 items-center gap-2 rounded-control px-3 text-small font-semi-bold whitespace-nowrap text-ink transition-colors duration-motion select-none hover:bg-ink/quiet data-popup-open:bg-ink/quiet motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  buttonClasses.focus,
  buttonClasses.disabled,
);

export type MenuBarTriggerProps = ClassNamed<MenuPrimitive.Trigger.Props>;

// The word of one menu in the bar, such as "File". It opens the menu that holds it, so it
// stands inside a `Menu` that stands inside the bar. Its words name the menu, so they are a
// noun. Base UI gives it the role of a menu item, and the arrow keys move between triggers.
export const MenuBarTrigger = function MenuBarTrigger({
  className,
  ...props
}: MenuBarTriggerProps) {
  return (
    <MenuPrimitive.Trigger
      data-slot="menu-bar-trigger"
      className={classNames(classesForTrigger, className)}
      {...props}
    />
  );
};

export type MenuBarContentProps = MenuContentProps;

// The panel of a menu of the bar: the Menu's panel, under its trigger, lined up with the start
// of the trigger and 8 pixels away from it. It keeps the Menu's measures, so the rows in it
// are the rows of the Menu. Where the window has no room it turns to the other side.
export const MenuBarContent = function MenuBarContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 8,
  ...props
}: MenuBarContentProps) {
  return (
    <MenuContent
      data-slot="menu-bar-content"
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
};
