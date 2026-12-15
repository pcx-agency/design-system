"use client";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@pcx.agency/design-system/components/navigation-menu";
import type { NavigationMenuProps } from "@pcx.agency/design-system/components/navigation-menu";
import type { MouseEvent } from "react";

import {
  navigationMenuPanels,
  navigationMenuPlainLink,
} from "./navigation-menu-data";
import { stayOnPage } from "./sample-link";

type NavigationMenuExampleProps = {
  // The name of the menu, so every example on the page has a name of its own.
  label: string;
  // The panel that is open, by its key, and what to do when another opens or it closes.
  value?: string | null;
  onValueChange?: (value: string | null) => void;
  // The element the popup is drawn into, for a picture that holds the menu open.
  container?: HTMLElement | null;
  // What the popup does where the window has no room, so a held picture can keep its place.
  collisionAvoidance?: NavigationMenuProps["collisionAvoidance"];
  // Where the popup stands along its trigger: at its start by default, or in its middle for a
  // bar that stands in the middle of its block.
  align?: NavigationMenuProps["align"];
  // The key of the link of the current page.
  current?: string;
  // Called with the name of a link when it is pressed.
  onFollow?: (name: string) => void;
  // True to end the bar with the plain link, which opens no panel.
  hasPlainLink?: boolean;
};

// The sample menu of a tool for projects: two triggers, each with its panel, then a plain link.
// The links lead to a reserved address, so a press stays on this page: the example reads it
// out instead.
export const NavigationMenuExample = function NavigationMenuExample({
  label,
  value,
  onValueChange,
  container,
  collisionAvoidance,
  align,
  current,
  onFollow,
  hasPlainLink = true,
}: NavigationMenuExampleProps) {
  // A press stays on the page, and the example reads out which link it was.
  const follow = (name: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    stayOnPage(event);
    onFollow?.(name);
  };

  return (
    <NavigationMenu
      label={label}
      value={value}
      onValueChange={
        onValueChange === undefined
          ? undefined
          : (next: string | null) => onValueChange(next)
      }
      collisionAvoidance={collisionAvoidance}
      align={align}
      container={container}>
      <NavigationMenuList>
        {navigationMenuPanels.map((panel) => (
          <NavigationMenuItem key={panel.key} value={panel.key}>
            <NavigationMenuTrigger>{panel.name}</NavigationMenuTrigger>
            <NavigationMenuContent
              className={panel.isWide ? "phone:w-xl phone:grid-cols-2" : ""}>
              {panel.entries.map((entry) => (
                <NavigationMenuLink
                  key={entry.key}
                  href={entry.href}
                  description={entry.description}
                  active={entry.key === current}
                  onClick={follow(entry.name)}>
                  {entry.name}
                </NavigationMenuLink>
              ))}
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        {hasPlainLink ? (
          <NavigationMenuItem value={navigationMenuPlainLink.key}>
            <NavigationMenuLink
              href={navigationMenuPlainLink.href}
              active={navigationMenuPlainLink.key === current}
              onClick={follow(navigationMenuPlainLink.name)}>
              {navigationMenuPlainLink.name}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ) : null}
      </NavigationMenuList>
    </NavigationMenu>
  );
};
