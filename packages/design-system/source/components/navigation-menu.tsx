"use client";

import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { createContext, useContext } from "react";
import type { ReactNode } from "react";

import { classNames } from "../class-names.ts";
import type { ClassNamed } from "../class-names.ts";

import { buttonClasses } from "./button-classes.ts";
import { IconChevron } from "./icons.tsx";
import { layerClasses } from "./layer.ts";
import { menuMeasures } from "./menu-measures.ts";

// A bar of links and triggers on Base UI, for the main pages of a website. A trigger opens one
// popup, the panel of the Menu, which holds the links of its item. When another trigger opens,
// the same popup changes its size to the new links, so the panel never jumps.
//
// An item of the bar is 40 pixels tall, in the small style at the semi-bold weight, with a wash
// of the ink under the pointer and while its panel is open. On a touch screen it takes a press
// within 44 pixels each way, as a button does.

// What a trigger and a link of the bar share. The chevron of a trigger is 16 pixels.
const classesForItem = classNames(
  buttonClasses.touch,
  "inline-flex h-10 shrink-0 items-center gap-1 rounded-control px-3 text-small font-semi-bold whitespace-nowrap text-ink transition-colors duration-motion select-none hover:bg-ink/quiet motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  buttonClasses.focus,
  buttonClasses.disabled,
);

// A link inside a panel is a row: its name, then one line of description under it. A row with a
// name only is 40 pixels tall, as a row of the Menu, and 56 with its description. Rows stand
// stacked with no room between them, so a row doesn't grow on a touch screen: a taller target
// would cover the row beside it. The panel has 8 pixels of padding, so the corner of a row is
// the corner of the panel less those 8 pixels (`rounded-control-in-2`).
const classesForRow = classNames(
  "flex min-h-10 flex-col justify-center rounded-control-in-2 px-3 py-2 text-small text-ink transition-colors duration-motion hover:bg-ink/quiet motion-reduce:transition-none",
  buttonClasses.focus,
);

// The name of a link. On the current page a line in Electric Blue stands under it, 2 pixels,
// so the current page is told by a line and by `aria-current`, never by a fill alone. The line
// is a bar with round ends, as the line of the current tab is, and as wide as the name. A bar
// is a fill, which forced colors take away, so there the name is underlined instead.
const classesForName =
  "relative w-fit font-semi-bold text-ink after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-0.5 after:hidden after:h-(--line-strong) after:rounded-pill after:bg-electric-blue-ink group-data-active/navigation-menu-link:after:block forced-colors:group-data-active/navigation-menu-link:underline";

// The popup is the panel of the Menu, and moves as it does. It also takes the size Base UI
// measures for the open content, so it follows that size from one panel to the next in the same
// 140 milliseconds. With reduced motion it only appears, and takes its new size at once.
const classesForPopup =
  "relative h-(--popup-height) max-h-(--available-height) w-(--popup-width) origin-(--transform-origin) transition-[opacity,translate,width,height]";

// The links of a panel fade, and move 4 pixels from the side of the trigger that opened them,
// while the popup changes its size. With reduced motion they only appear.
const classesForMotion =
  "transition-[opacity,translate] duration-motion motion-reduce:transition-none data-starting-style:opacity-0 data-ending-style:opacity-0 data-[activation-direction=right]:data-starting-style:translate-x-1 data-[activation-direction=right]:data-ending-style:-translate-x-1 data-[activation-direction=left]:data-starting-style:-translate-x-1 data-[activation-direction=left]:data-ending-style:translate-x-1";

// True inside a panel, so a link knows whether it is an item of the bar or a row of a panel.
const InsideContent = createContext(false);

export type NavigationMenuProps =
  ClassNamed<NavigationMenuPrimitive.Root.Props> &
    Pick<
      NavigationMenuPrimitive.Positioner.Props,
      "align" | "collisionAvoidance"
    > & {
      // The name of the menu, which names its bar: a screen reader says "Main navigation" by
      // default. A page with two menus gives each its own name.
      label?: string;
      // The name of the popup, which is a navigation landmark of its own while a panel is open,
      // so it takes a name apart from the bar's: "Main, links" by default.
      popupLabel?: string;
      // The element the popup is drawn into, the body by default. A figure that holds the menu
      // open passes its own element, so the popup stays inside it.
      container?: NavigationMenuPrimitive.Portal.Props["container"];
    };

// The menu itself: a named `nav` that holds the bar, a `NavigationMenuList`, and draws the one
// popup that every panel opens in. The popup stands 8 pixels under its trigger, keeps 8 pixels
// from the edge of the window and is never taller than the room under the trigger.
// `collisionAvoidance` says what the popup does where the window has no room: by default it
// turns to the other side, and a caller can hold it in place. It opens on
// hover, on a press and from the keyboard. On a phone the bar wraps onto a second line: a full
// menu of a website on a phone belongs in a Sheet.
export const NavigationMenu = function NavigationMenu({
  align = "start",
  label = "Main",
  popupLabel = `${label}, links`,
  collisionAvoidance,
  container,
  className,
  children,
  ...props
}: NavigationMenuProps) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      aria-label={label}
      className={classNames("relative max-w-full", className)}
      {...props}>
      {children}
      <NavigationMenuPrimitive.Portal container={container}>
        <NavigationMenuPrimitive.Positioner
          className={classNames(
            layerClasses.positioner,
            "h-(--positioner-height) w-(--positioner-width) max-w-(--available-width)",
          )}
          align={align}
          side="bottom"
          sideOffset={menuMeasures.panel.offset}
          collisionAvoidance={collisionAvoidance}
          collisionPadding={menuMeasures.windowRoom}>
          <NavigationMenuPrimitive.Popup
            data-slot="navigation-menu-popup"
            aria-label={popupLabel}
            className={classNames(
              layerClasses.panel,
              layerClasses.motion,
              classesForPopup,
            )}>
            <NavigationMenuPrimitive.Viewport
              data-slot="navigation-menu-viewport"
              className="relative size-full overflow-hidden"
            />
          </NavigationMenuPrimitive.Popup>
        </NavigationMenuPrimitive.Positioner>
      </NavigationMenuPrimitive.Portal>
    </NavigationMenuPrimitive.Root>
  );
};

export type NavigationMenuListProps =
  ClassNamed<NavigationMenuPrimitive.List.Props>;

// The bar: a list of items, 4 pixels apart. On a narrow screen it wraps onto a second line, 4
// pixels under the first, and never scrolls the page sideways. The arrow keys move along it.
export const NavigationMenuList = function NavigationMenuList({
  className,
  ...props
}: NavigationMenuListProps) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={classNames("flex flex-wrap items-center gap-1", className)}
      {...props}
    />
  );
};

export type NavigationMenuItemProps =
  ClassNamed<NavigationMenuPrimitive.Item.Props>;

// One item of the bar. It holds a trigger and its content, or a single link. A caller that
// reads which panel is open gives each item a `value`.
export const NavigationMenuItem = function NavigationMenuItem({
  className,
  ...props
}: NavigationMenuItemProps) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={className}
      {...props}
    />
  );
};

export type NavigationMenuTriggerProps =
  ClassNamed<NavigationMenuPrimitive.Trigger.Props>;

// The button that opens the panel of its item. Its chevron points down, and up while the panel
// is open, and it names no color: it takes the color of the words, as an icon is as strong as
// the letters beside it. Its words name the panel, so they are a noun, such as "Product".
export const NavigationMenuTrigger = function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuTriggerProps) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={classNames(
        classesForItem,
        "group/navigation-menu-trigger pr-2 data-popup-open:bg-ink/quiet",
        className,
      )}
      {...props}>
      {children}
      <IconChevron className="rotate-90 group-data-popup-open/navigation-menu-trigger:-rotate-90" />
    </NavigationMenuPrimitive.Trigger>
  );
};

export type NavigationMenuContentProps =
  ClassNamed<NavigationMenuPrimitive.Content.Props>;

// The links of one item, shown in the popup while its trigger is open. It is 320 pixels wide
// with 8 pixels of padding, never wider than the window less 8 pixels each side, and it
// scrolls inside itself when it is taller than the room under the trigger. A wider panel, or
// one in two columns, takes its classes from outside, such as `phone:w-xl phone:grid-cols-2`.
export const NavigationMenuContent = function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuContentProps) {
  return (
    <InsideContent value>
      <NavigationMenuPrimitive.Content
        data-slot="navigation-menu-content"
        className={classNames(
          "grid max-h-[calc(var(--available-height)_-_2px)] w-80 max-w-[calc(var(--available-width)_-_2px)] overflow-x-hidden overflow-y-auto p-2",
          classesForMotion,
          className,
        )}
        {...props}
      />
    </InsideContent>
  );
};

export type PropsForNavigationMenuLink =
  ClassNamed<NavigationMenuPrimitive.Link.Props> & {
    // One line under the name, in the muted ink, for a link inside a panel.
    description?: ReactNode;
  };

// A real link, with an `href`. In the bar it looks like a trigger without a chevron; inside a
// panel it is a row with its name and a line of description. The link of the current page
// takes `active`: it carries `aria-current="page"` and a line in Electric Blue under its name.
// It closes the menu when it is pressed, as a link row of the Menu does.
export const NavigationMenuLink = function NavigationMenuLink({
  className,
  closeOnClick = true,
  description,
  children,
  ...props
}: PropsForNavigationMenuLink) {
  const isInPanel = useContext(InsideContent);
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      closeOnClick={closeOnClick}
      className={classNames(
        "group/navigation-menu-link",
        isInPanel ? classesForRow : classesForItem,
        className,
      )}
      {...props}>
      <span data-slot="navigation-menu-link-name" className={classesForName}>
        {children}
      </span>
      {description === undefined ? null : (
        <span
          data-slot="navigation-menu-link-description"
          className="text-small text-muted-ink">
          {description}
        </span>
      )}
    </NavigationMenuPrimitive.Link>
  );
};
