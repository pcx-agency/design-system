"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";

import { IconCheck, IconChevron } from "./icons.tsx";

// A menu of actions on Base UI, in parts: the menu holds the state, the trigger opens it, and
// the content is its panel, with rows inside. Any element can be the trigger, through
// `render`, such as a Button. There is no destructive look yet: the tokens have no status
// colors, so a row that deletes looks like any other until they do.
//
// The panel has 4 pixels of padding, so the corner of a row is the corner of the panel less
// those 4 pixels (`rounded-control-in-1`). If the padding of the panel changes, so must that
// class on every row.

// The row under the pointer or the keyboard is a solid field in Electric Blue, and its text,
// icon and shortcut take the letters of that field. That field is also its focus mark.
const rowHighlighted =
  "data-highlighted:bg-electric-blue-fill data-highlighted:text-electric-blue-fill-ink data-highlighted:[&_svg]:text-electric-blue-fill-ink";

// A row is 40 pixels tall on every screen, and has no press nudge. It doesn't grow on a touch
// screen, because rows stand stacked with no room between them, so a taller target would cover
// the row beside it. An icon in it is 16 pixels. Its words are in the small style at the semi-bold weight, as a button is. Every part that is a row takes these classes.
const rowBase = `group/menu-item relative flex h-10 cursor-default items-center gap-2 rounded-control-in-1 px-3 text-small font-semi-bold text-ink outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:text-muted-ink ${rowHighlighted}`;

// The panel moves in from the side of its trigger, and fades. With reduced motion it only appears.
const motionPanel =
  "transition-[opacity,translate] duration-140 motion-reduce:transition-none data-starting-style:opacity-0 data-ending-style:opacity-0 data-[side=bottom]:data-starting-style:-translate-y-1 data-[side=bottom]:data-ending-style:-translate-y-1 data-[side=top]:data-starting-style:translate-y-1 data-[side=top]:data-ending-style:translate-y-1 data-[side=right]:data-starting-style:-translate-x-1 data-[side=right]:data-ending-style:-translate-x-1 data-[side=left]:data-starting-style:translate-x-1 data-[side=left]:data-ending-style:translate-x-1";

// Classes from outside win over the part's own.
type ClassNamed<Props> = Omit<Props, "className"> & { className?: string };

export const Menu = function Menu(props: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="menu" {...props} />;
};

// The element that opens the menu. A trigger that is not a button passes its own element
// through `render`.
export const MenuTrigger = function MenuTrigger(
  props: MenuPrimitive.Trigger.Props,
) {
  return <MenuPrimitive.Trigger data-slot="menu-trigger" {...props} />;
};

type MenuContentProps = ClassNamed<MenuPrimitive.Popup.Props> &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >;

// The panel of the menu: at least 192 pixels wide, a hairline in the strong line, and the
// field of the top bar, the ground at 82 percent with a blur. It sits 8 pixels from its
// trigger and keeps 8 pixels from the edge of the window. It has no shadow.
export const MenuContent = function MenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 8,
  className,
  ...props
}: MenuContentProps) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionPadding={8}>
        <MenuPrimitive.Popup
          data-slot="menu-content"
          className={classNames(
            "max-h-(--available-height) min-w-48 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-control border border-strong-line bg-ground/82 p-1 backdrop-blur-[14px] outline-none",
            motionPanel,
            className,
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
};

export const MenuGroup = function MenuGroup(props: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="menu-group" {...props} />;
};

// The heading of a group. It must stand inside a `MenuGroup`, which it names.
export const MenuLabel = function MenuLabel({
  className,
  ...props
}: ClassNamed<MenuPrimitive.GroupLabel.Props>) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="menu-label"
      className={classNames(
        "flex h-8 items-center px-3 text-label text-muted-ink uppercase",
        className,
      )}
      {...props}
    />
  );
};

// A row that does something. Disabled rows are half as strong and take no pointer.
export const MenuItem = function MenuItem({
  className,
  ...props
}: ClassNamed<MenuPrimitive.Item.Props>) {
  return (
    <MenuPrimitive.Item
      data-slot="menu-item"
      className={classNames(rowBase, className)}
      {...props}
    />
  );
};

// A row that is a link, such as a page or a section. It is a real link, so it can be opened in a
// new tab, and it closes the menu when it is pressed.
export const MenuItemLink = function MenuItemLink({
  className,
  closeOnClick = true,
  ...props
}: ClassNamed<MenuPrimitive.LinkItem.Props>) {
  return (
    <MenuPrimitive.LinkItem
      data-slot="menu-link-item"
      closeOnClick={closeOnClick}
      className={classNames(rowBase, className)}
      {...props}
    />
  );
};

export const MenuInner = function MenuInner(
  props: MenuPrimitive.SubmenuRoot.Props,
) {
  return <MenuPrimitive.SubmenuRoot data-slot="menu-inner" {...props} />;
};

// A row that opens another panel. While that panel is open, the row has a wash of the ink.
export const MenuInnerTrigger = function MenuInnerTrigger({
  className,
  children,
  ...props
}: ClassNamed<MenuPrimitive.SubmenuTrigger.Props>) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="menu-inner-trigger"
      className={classNames(
        rowBase,
        "data-popup-open:not-data-highlighted:bg-ink/10",
        className,
      )}
      {...props}>
      {children}
      <IconChevron className="ml-auto" />
    </MenuPrimitive.SubmenuTrigger>
  );
};

// The panel of an inner menu looks like the panel of the menu. It opens at the side of its row,
// level with the first row of that panel: the align offset is -5, the 4 pixels of padding and
// the 1 pixel line of the parent. The row ends 5 pixels inside the outer edge of the parent
// panel, so the side offset is 9: 5 to reach that edge, and 4 of air beyond it.
export const MenuInnerContent = function MenuInnerContent({
  alignOffset = -5,
  side = "right",
  sideOffset = 9,
  ...props
}: MenuContentProps) {
  return (
    <MenuContent
      data-slot="menu-inner-content"
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
};

// The mark column of a row that can be on: 16 pixels wide, at the start, so the words of every
// such row line up.
const columnMark = "flex size-4 shrink-0 items-center justify-center";

// A row that is on or off. A check stands in its column while it is on.
export const MenuCheckboxItem = function MenuCheckboxItem({
  className,
  children,
  ...props
}: ClassNamed<MenuPrimitive.CheckboxItem.Props>) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="menu-checkbox-item"
      className={classNames(rowBase, className)}
      {...props}>
      <span className={columnMark} data-slot="menu-checkbox-mark">
        <MenuPrimitive.CheckboxItemIndicator>
          <IconCheck />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
};

export const MenuRadioGroup = function MenuRadioGroup(
  props: MenuPrimitive.RadioGroup.Props,
) {
  return <MenuPrimitive.RadioGroup data-slot="menu-radio-group" {...props} />;
};

// One row of a group where a single row is on. A dot stands in its column while it is chosen.
export const MenuRadioItem = function MenuRadioItem({
  className,
  children,
  ...props
}: ClassNamed<MenuPrimitive.RadioItem.Props>) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="menu-radio-item"
      className={classNames(rowBase, className)}
      {...props}>
      <span className={columnMark} data-slot="menu-radio-mark">
        <MenuPrimitive.RadioItemIndicator>
          <i className="block size-1.5 rounded-full bg-current" />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  );
};

// A hairline that reaches both edges of the panel, with 4 pixels above and below.
export const MenuSeparator = function MenuSeparator({
  className,
  ...props
}: ClassNamed<MenuPrimitive.Separator.Props>) {
  return (
    <MenuPrimitive.Separator
      data-slot="menu-separator"
      className={classNames(
        "-mx-1 my-1 h-(--line-hairline) bg-line",
        className,
      )}
      {...props}
    />
  );
};

// The keys of a row, in the code type, at the end of the row. It stands inside a row. It is
// hidden from screen readers, so the keys don't become part of the name of the row: the caller
// names the keys on the row with `aria-keyshortcuts`.
export const MenuShortcut = function MenuShortcut({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="menu-shortcut"
      className={classNames(
        "ml-auto font-mono text-code text-muted-ink group-data-highlighted/menu-item:text-electric-blue-fill-ink",
        className,
      )}
      {...props}
    />
  );
};
