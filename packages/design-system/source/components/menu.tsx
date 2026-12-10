"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { IconCheck, IconChevron } from "./icons.tsx";

// A menu of actions on Base UI, in parts: the menu holds the state, the trigger opens it, and
// the content is its panel, with rows inside. Any element can be the trigger, through
// `render`, such as a Button. A row that deletes says so with `variant="deleting"` and takes the
// error roles of the theme, which is Digital Pink; every other row is the default one.
//
// The panel has 4 pixels of padding, so the corner of a row is the corner of the panel less
// those 4 pixels (`rounded-control-in-1`). If the padding of the panel changes, so must that
// class on every row.

// The row under the pointer or the keyboard is a solid field in Electric Blue, and its text,
// icon and shortcut take the letters of that field. That field is also its focus mark.
const rowHighlighted =
  "data-highlighted:bg-electric-blue-fill data-highlighted:text-electric-blue-fill-ink data-highlighted:[&_svg]:text-electric-blue-fill-ink";

// A row that deletes has the same field, in the error roles: at rest its words and icon take
// the error ink, and under the pointer or the keyboard it is a solid field in the error fill,
// with the letters of that fill. It never shows Electric Blue.
const rowDeletingHighlighted =
  "data-highlighted:bg-error-fill data-highlighted:text-error-fill-ink data-highlighted:[&_svg]:text-error-fill-ink";

// A row is 40 pixels tall on every screen, and has no press nudge. It doesn't grow on a touch
// screen, because rows stand stacked with no room between them, so a taller target would cover
// the row beside it. An icon in it is 16 pixels. Its words are in the small style at the
// semi-bold weight, as a button is. Every part that is a row takes these classes. The colors
// are not here: they are the look of the row, below.
const rowBase =
  "group/menu-item relative flex h-10 cursor-default items-center gap-2 rounded-control-in-1 px-3 text-small font-semi-bold outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

// The colors of an ordinary row: ink words, an icon in the muted ink, and the Electric Blue
// field.
const rowDefault = `text-ink [&_svg]:text-muted-ink ${rowHighlighted}`;

// The colors of a row that deletes. Its keys stay in the muted ink at rest, as the keys of
// every row do.
const rowDeleting = `text-error-ink [&_svg]:text-error-ink ${rowDeletingHighlighted}`;

// A row carries one highlighted look and never two, so the look is picked here, once, and
// never laid over the other. Every row part takes the default, and `MenuItem` takes the pick.
const rowLook = cva(rowBase, {
  variants: {
    variant: { default: rowDefault, deleting: rowDeleting },
  },
  defaultVariants: { variant: "default" },
});

// The panel moves in from the side of its trigger, and fades. With reduced motion it only appears.
const motionPanel =
  "transition-[opacity,translate] duration-motion motion-reduce:transition-none data-starting-style:opacity-0 data-ending-style:opacity-0 data-[side=bottom]:data-starting-style:-translate-y-1 data-[side=bottom]:data-ending-style:-translate-y-1 data-[side=top]:data-starting-style:translate-y-1 data-[side=top]:data-ending-style:translate-y-1 data-[side=right]:data-starting-style:-translate-x-1 data-[side=right]:data-ending-style:-translate-x-1 data-[side=left]:data-starting-style:translate-x-1 data-[side=left]:data-ending-style:translate-x-1";

export type MenuProps = MenuPrimitive.Root.Props;

// The menu itself. It draws nothing: it holds whether the menu is open, and its trigger and its
// content stand inside it.
export const Menu = function Menu(props: MenuProps) {
  return <MenuPrimitive.Root data-slot="menu" {...props} />;
};

export type MenuTriggerProps = MenuPrimitive.Trigger.Props;

// The element that opens the menu. A trigger that is not a button passes its own element
// through `render`.
export const MenuTrigger = function MenuTrigger(props: MenuTriggerProps) {
  return <MenuPrimitive.Trigger data-slot="menu-trigger" {...props} />;
};

export type MenuContentProps = ClassNamed<MenuPrimitive.Popup.Props> &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "collisionAvoidance"
  > &
  Pick<MenuPrimitive.Portal.Props, "container">;

// The panel of the menu: at least 192 pixels wide, a hairline in the strong line, and the
// field of the top bar, the ground at 82 percent with a blur. It sits 8 pixels from its
// trigger and keeps 8 pixels from the edge of the window. It has no shadow. `container` moves
// it from the end of the page into an element of the caller, as every part with a portal does.
// `collisionAvoidance` says what the panel does where the window has no room: by default it
// turns to the other side, and a caller can hold it in place.
export const MenuContent = function MenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 8,
  collisionAvoidance,
  container,
  className,
  ...props
}: MenuContentProps) {
  return (
    <MenuPrimitive.Portal container={container}>
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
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

export type MenuGroupProps = MenuPrimitive.Group.Props;

// Rows that belong together. It renders a group, with no look of its own: a `MenuLabel` inside
// it names the group.
export const MenuGroup = function MenuGroup(props: MenuGroupProps) {
  return <MenuPrimitive.Group data-slot="menu-group" {...props} />;
};

export type PropsForMenuLabel = ClassNamed<MenuPrimitive.GroupLabel.Props>;

// The heading of a group. It must stand inside a `MenuGroup`, which it names.
export const MenuLabel = function MenuLabel({
  className,
  ...props
}: PropsForMenuLabel) {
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

export type MenuItemProps = ClassNamed<MenuPrimitive.Item.Props> &
  VariantProps<typeof rowLook>;

// A row that does something. Disabled rows are half as strong and take no pointer. A row that
// deletes takes `variant="deleting"`: it stands last, under a line, and the caller asks before
// it deletes. The row says its variant in `data-variant`, so its keys read it through the
// group.
export const MenuItem = function MenuItem({
  variant = "default",
  className,
  ...props
}: MenuItemProps) {
  return (
    <MenuPrimitive.Item
      data-slot="menu-item"
      data-variant={variant}
      className={classNames(rowLook({ variant }), className)}
      {...props}
    />
  );
};

export type PropsForMenuItemLink = ClassNamed<MenuPrimitive.LinkItem.Props>;

// A row that is a link, such as a page or a section. It is a real link, so it can be opened in a
// new tab, and it closes the menu when it is pressed.
export const MenuItemLink = function MenuItemLink({
  className,
  closeOnClick = true,
  ...props
}: PropsForMenuItemLink) {
  return (
    <MenuPrimitive.LinkItem
      data-slot="menu-link-item"
      closeOnClick={closeOnClick}
      className={classNames(rowLook(), className)}
      {...props}
    />
  );
};

export type MenuInnerProps = MenuPrimitive.SubmenuRoot.Props;

// An inner menu, which opens from a row of its parent. It draws nothing: its trigger, a
// `MenuInnerTrigger`, and its content, a `MenuInnerContent`, stand inside it.
export const MenuInner = function MenuInner(props: MenuInnerProps) {
  return <MenuPrimitive.SubmenuRoot data-slot="menu-inner" {...props} />;
};

export type MenuInnerTriggerProps =
  ClassNamed<MenuPrimitive.SubmenuTrigger.Props>;

// A row that opens another panel. While that panel is open, the row has a wash of the ink.
export const MenuInnerTrigger = function MenuInnerTrigger({
  className,
  children,
  ...props
}: MenuInnerTriggerProps) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="menu-inner-trigger"
      className={classNames(
        rowLook(),
        "data-popup-open:not-data-highlighted:bg-ink/10",
        className,
      )}
      {...props}>
      {children}
      <IconChevron className="ml-auto" />
    </MenuPrimitive.SubmenuTrigger>
  );
};

export type MenuInnerContentProps = MenuContentProps;

// The panel of an inner menu looks like the panel of the menu. It opens at the side of its row,
// level with the first row of that panel: the align offset is -5, the 4 pixels of padding and
// the line of the parent, one pixel. The row ends 5 pixels inside the outer edge of the parent
// panel, so the side offset is nine: 5 to reach that edge, and 4 of air beyond it.
export const MenuInnerContent = function MenuInnerContent({
  alignOffset = -5,
  side = "right",
  sideOffset = 9,
  ...props
}: MenuInnerContentProps) {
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

export type PropsForMenuCheck = ClassNamed<MenuPrimitive.CheckboxItem.Props>;

// A row that is on or off. A check stands in its column while it is on.
export const MenuCheck = function MenuCheck({
  className,
  children,
  ...props
}: PropsForMenuCheck) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="menu-check-item"
      className={classNames(rowLook(), className)}
      {...props}>
      <span className={columnMark} data-slot="menu-check-mark">
        <MenuPrimitive.CheckboxItemIndicator>
          <IconCheck />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
};

export type MenuRadioGroupProps = MenuPrimitive.RadioGroup.Props;

// Rows of which a single one is on. It renders a group, with no look of its own: it holds the
// value, and its rows are `MenuRadioItem`.
export const MenuRadioGroup = function MenuRadioGroup(
  props: MenuRadioGroupProps,
) {
  return <MenuPrimitive.RadioGroup data-slot="menu-radio-group" {...props} />;
};

export type MenuRadioItemProps = ClassNamed<MenuPrimitive.RadioItem.Props>;

// One row of a group where a single row is on. A dot stands in its column while it is chosen.
export const MenuRadioItem = function MenuRadioItem({
  className,
  children,
  ...props
}: MenuRadioItemProps) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="menu-radio-item"
      className={classNames(rowLook(), className)}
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

export type MenuSeparatorProps = ClassNamed<MenuPrimitive.Separator.Props>;

// A hairline that reaches both edges of the panel, with 4 pixels above and below.
export const MenuSeparator = function MenuSeparator({
  className,
  ...props
}: MenuSeparatorProps) {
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

export type MenuShortcutProps = ComponentProps<"span">;

// The keys of a row, in the code type, at the end of the row. They are muted at rest, and take
// the letters of the field under the pointer: those of Electric Blue, or those of the error
// fill on a row that deletes. It stands inside a row. It is hidden from screen readers, so the
// keys don't become part of the name of the row: the caller names the keys on the row with
// `aria-keyshortcuts`.
export const MenuShortcut = function MenuShortcut({
  className,
  ...props
}: MenuShortcutProps) {
  return (
    <span
      aria-hidden="true"
      data-slot="menu-shortcut"
      className={classNames(
        "ml-auto font-mono text-code text-muted-ink group-data-highlighted/menu-item:not-group-data-[variant=deleting]/menu-item:text-electric-blue-fill-ink group-data-[variant=deleting]/menu-item:group-data-highlighted/menu-item:text-error-fill-ink",
        className,
      )}
      {...props}
    />
  );
};
