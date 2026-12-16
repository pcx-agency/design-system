"use client";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import type { KeyboardEvent } from "react";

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
  return <ContextMenuPrimitive.Root {...props} />;
};

// Classes from outside win over the area's own.
export type ContextMenuTriggerProps =
  ClassNamed<ContextMenuPrimitive.Trigger.Props>;

// Shift and F10, or the Menu key, open the menu of the area in focus, as they open the menu of the
// system. Base UI opens a context menu on the event of a right-click, which not every browser
// sends for these keys: Chrome sends it for the Menu key alone. So the area stops the browser's
// own and sends that event itself, once, at the start of its content and its bottom edge, where
// the menu then opens. A control inside the area keeps its own keys.
const openFromKeyboard = function openFromKeyboard(
  event: KeyboardEvent<HTMLElement>,
) {
  const isMenuKey =
    event.key === "ContextMenu" || (event.shiftKey && event.key === "F10");
  const area = event.currentTarget;
  if (!isMenuKey || event.target !== area || event.defaultPrevented) {
    return;
  }
  event.preventDefault();
  const box = area.getBoundingClientRect();
  area.dispatchEvent(
    new MouseEvent("contextmenu", {
      bubbles: true,
      cancelable: true,
      clientX: box.left + Number.parseFloat(getComputedStyle(area).paddingLeft),
      clientY: box.bottom,
    }),
  );
};

// The area that takes the press. It has no look of its own: the caller gives it a width, a
// height and a ground. On a touch screen the text in it can't be selected, so a long press
// opens the menu and never starts a selection. Base UI turns off the callout of iOS for a long
// press on a link or an image in it, through the style of the area. A pointer keeps its
// selection. An area that takes the focus (`tabIndex={0}`) shows the focus outline, and opens its
// menu with Shift and F10 or with the Menu key. A person may not know of a right-click, so every
// action in the menu must also stand elsewhere on the page.
export const ContextMenuTrigger = function ContextMenuTrigger({
  className,
  onKeyDown,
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
      onKeyDown={(event) => {
        onKeyDown?.(event);
        openFromKeyboard(event);
      }}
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
