"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { IconChevron } from "@pcx.agency/design-system/components/icons";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItemLink,
  MenuLabel,
  MenuSeparator,
  MenuTrigger,
} from "@pcx.agency/design-system/components/menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

import { ExampleIconMenu } from "./example-icons";

type TopBarMenuLink = { href: string; name: string };

type PageRowsProps = {
  pages: readonly TopBarMenuLink[];
  // The page shown. Its row is marked with `aria-current="page"` and a dot.
  currentHref: string;
};

// The pages of one half as rows of a menu. Every row is a real link, so it works as one: it
// can be opened in a new tab, and it is read as a link. The row of the page shown is the
// current page. On the page of a part, the row of the list of parts is marked as the current
// place, not as the page.
const PageRows = function PageRows({ pages, currentHref }: PageRowsProps) {
  const path = usePathname();
  return (
    <Fragment>
      {pages.map((page) => (
        <MenuItemLink
          key={page.href}
          render={<Link href={page.href} />}
          aria-current={
            page.href === path
              ? "page"
              : page.href === currentHref
                ? "true"
                : undefined
          }>
          {page.name}
          {page.href === currentHref ? (
            <i
              className="ml-auto size-1.5 rounded-full bg-accent group-data-highlighted/menu-item:bg-current"
              aria-hidden="true"
            />
          ) : null}
        </MenuItemLink>
      ))}
    </Fragment>
  );
};

type PagesMenuProps = {
  // The name of the half, such as "Brand".
  name: string;
  // The pages of the half.
  pages: readonly TopBarMenuLink[];
  currentHref: string;
  // The look of a link of the bar, which the button shares.
  className: string;
};

// One half of the guidelines in the bar: a quiet button that opens the pages of the half. It
// is marked as current when the page shown is one of them, and its chevron turns when the menu
// is open.
export const PagesMenu = function PagesMenu({
  name,
  pages,
  currentHref,
  className,
}: PagesMenuProps) {
  const isCurrent = pages.some((page) => page.href === currentHref);
  return (
    <Menu>
      <MenuTrigger
        data-current={isCurrent ? "" : undefined}
        className={`group/half inline-flex cursor-pointer items-center gap-1 pr-1.5 data-popup-open:bg-muted-ink/quiet data-popup-open:text-ink ${className}`}>
        {name}
        <IconChevron className="size-4 rotate-90 transition-transform duration-motion group-data-popup-open/half:-rotate-90" />
      </MenuTrigger>
      <MenuContent align="start">
        <PageRows pages={pages} currentHref={currentHref} />
      </MenuContent>
    </Menu>
  );
};

type TopBarMenuProps = {
  // The two halves of the guidelines, each with its pages.
  halves: readonly { name: string; pages: readonly TopBarMenuLink[] }[];
  currentHref: string;
  // The sections of this page.
  sections: readonly TopBarMenuLink[];
};

// The menu of the top bar, for the widths where the bar hides its section links. It holds the
// pages of each half under the name of the half, then the sections of the page.
export const TopBarMenu = function TopBarMenu({
  halves,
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
        <ExampleIconMenu />
      </MenuTrigger>
      <MenuContent align="end">
        {halves.map((half) => (
          <Fragment key={half.name}>
            <MenuGroup>
              <MenuLabel>{half.name}</MenuLabel>
              <PageRows pages={half.pages} currentHref={currentHref} />
            </MenuGroup>
            <MenuSeparator />
          </Fragment>
        ))}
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
