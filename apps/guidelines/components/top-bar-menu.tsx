"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItemLink,
  MenuLabel,
  MenuSeparator,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { MenuIcon } from "lucide-react";

type TopBarMenuLink = { href: string; name: string };

type TopBarMenuProps = {
  // The pages of the guidelines. The one shown is marked with `aria-current="page"`.
  pages: readonly TopBarMenuLink[];
  currentHref: string;
  // The sections of this page.
  sections: readonly TopBarMenuLink[];
};

// The menu of the top bar, for the widths where the bar hides its section links. Every row is
// a real link, so it works as one: it can be opened in a new tab, and it is read as a link.
export const TopBarMenu = function TopBarMenu({
  pages,
  currentHref,
  sections,
}: TopBarMenuProps) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <Button
            variant="ghost"
            color="ink"
            size="icon-small"
            aria-label="Menu"
            className="broad:hidden"
          />
        }>
        <MenuIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuContent align="end">
        <MenuGroup>
          <MenuLabel>Pages</MenuLabel>
          {pages.map((page) => (
            <MenuItemLink
              key={page.href}
              href={page.href}
              aria-current={page.href === currentHref ? "page" : undefined}>
              {page.name}
              {page.href === currentHref ? (
                <i
                  className="ml-auto size-1.5 rounded-full bg-accent group-data-highlighted/menu-item:bg-current"
                  aria-hidden="true"
                />
              ) : null}
            </MenuItemLink>
          ))}
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuLabel>On this page</MenuLabel>
          {sections.map((section) => (
            <MenuItemLink key={section.href} href={section.href}>
              {section.name}
            </MenuItemLink>
          ))}
        </MenuGroup>
      </MenuContent>
    </Menu>
  );
};
