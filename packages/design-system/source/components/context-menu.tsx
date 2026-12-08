"use client";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { MenuContent } from "./menu.tsx";
import type { MenuContentProps } from "./menu.tsx";

// A menu that opens at the pointer, on a right-click or on a long press, in parts: the context
// menu holds the state, its trigger is the area that takes the press, and its content is the
// panel. The rows inside are the Menu's own (`MenuItem`, `MenuCheck`, `MenuRadioGroup`,
// `MenuInner` and the rest), because Base UI's context menu takes the items of the menu: its
// items, groups, separators and inner menus are the very same parts as the Menu's.

export type ContextMenuProps = ContextMenuPrimitive.Root.Props;

// The context menu itself. It draws nothing: it holds whether the menu is open, and its trigger
// and its content stand inside it.
export const ContextMenu = function ContextMenu(props: ContextMenuProps) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />;
};

// Classes from outside win over the area's own.
export type ContextMenuTriggerProps =
  ClassNamed<ContextMenuPrimitive.Trigger.Props>;

// The area that takes the press. It has no look of its own: the caller gives it a width, a
// height and a ground. On a touch screen the text in it can't be selected, so a long press
// opens the menu and never starts a selection. Base UI turns off the callout of iOS for a long
// press on a link or an image in it, through the style of the area. A pointer keeps its
// selection. Right-click and long press are the only ways in that the part guarantees, so every
// action in the menu must also stand elsewhere on the page. An area that takes the focus
// (`tabIndex={0}`) shows the focus outline.
export const ContextMenuTrigger = function ContextMenuTrigger({
  className,
  ...props
}: ContextMenuTriggerProps) {
  return (
    <ContextMenuPrimitive.Trigger
      data-slot="context-menu-trigger"
      className={classNames(
        buttonClasses.focus,
        "pointer-coarse:select-none",
        className,
      )}
      {...props}
    />
  );
};

export type ContextMenuContentProps = MenuContentProps;

// The panel of the Menu, opened at the pointer: its corner stands on the point that was pressed,
// to the right of it and level with it, and it turns to the other side where the window has no
// room. It keeps the Menu's measures: a hairline in the strong line, the ground at 82 percent
// with a blur, and 8 pixels from the edge of the window. It has no shadow.
export const ContextMenuContent = function ContextMenuContent({
  align = "start",
  alignOffset = 0,
  side = "right",
  sideOffset = 0,
  ...props
}: ContextMenuContentProps) {
  return (
    <MenuContent
      data-slot="context-menu-content"
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
};
