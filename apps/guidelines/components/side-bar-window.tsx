"use client";

import {
  SideBar,
  SideBarInset,
  SideBarProvider,
  SideBarTrigger,
} from "@pcx-agency/design-system/components/side-bar";
import {
  AnchorForTrail,
  ItemForTrail,
  ListForTrail,
  PageForTrail,
  SeparatorForTrail,
  Trail,
} from "@pcx-agency/design-system/components/trail";
import type { ReactNode } from "react";

import { sampleAddress, stayOnPage } from "./sample-link";
import { sideBarLabel } from "./side-bar-data";

type PropsForSideBarWindow = {
  // What the window shows, in a few words, such as "slides away". The side bar and the trail of
  // the window say it after their own name, so no two landmarks of the page share a name.
  name: string;
  // The size of the window, as classes.
  box: string;
  collapsible?: "offcanvas" | "icon" | "none";
  // The state, where the example holds it to read it out.
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  hasShortcut?: boolean;
  // The rows of the side bar.
  navigation: ReactNode;
  // Where the page beside the side bar stands in the tool, in the bar over it: the group, then
  // the page itself.
  place: string;
  page?: string;
  // The classes of the page beside the side bar, where the example changes them.
  inset?: string;
  // The page beside the side bar.
  children: ReactNode;
};

// A box of fixed height with a line and the corner of a control, which plays the window of the
// studio's tool: the side bar at its left, and the page beside it, under a bar that holds the
// trigger and the trail of the page, drawn by the Trail: the group as a link, then the page. The
// page scrolls inside the box. The page of these guidelines has its own `main`, so the inset is a
// `div` here. Every window of the page stands in one of these.
export const SideBarWindow = function SideBarWindow({
  name,
  box,
  collapsible = "offcanvas",
  open,
  onOpenChange,
  hasShortcut = false,
  navigation,
  place,
  page,
  inset = "",
  children,
}: PropsForSideBarWindow) {
  return (
    <SideBarProvider
      open={open}
      onOpenChange={onOpenChange}
      hasShortcut={hasShortcut}
      className={`overflow-hidden rounded-control border border-line ${box}`}>
      <SideBar label={`${sideBarLabel}, ${name}`} collapsible={collapsible}>
        {navigation}
      </SideBar>
      <SideBarInset
        isMain={false}
        className={`min-h-0 overflow-y-auto ${inset}`}>
        <div
          className={`flex h-14 shrink-0 items-center gap-3 border-b border-line ${collapsible === "none" ? "px-8" : "px-4"}`}>
          {collapsible === "none" ? null : <SideBarTrigger />}
          <Trail label={`Trail, ${name}`} className="min-w-0">
            <ListForTrail>
              <ItemForTrail>
                {page === undefined ? (
                  <PageForTrail>{place}</PageForTrail>
                ) : (
                  <AnchorForTrail
                    href={sampleAddress(`/${place.toLowerCase()}`)}
                    onClick={stayOnPage}>
                    {place}
                  </AnchorForTrail>
                )}
                {page === undefined ? null : <SeparatorForTrail />}
              </ItemForTrail>
              {page === undefined ? null : (
                <ItemForTrail>
                  <PageForTrail>{page}</PageForTrail>
                </ItemForTrail>
              )}
            </ListForTrail>
          </Trail>
        </div>
        <div className="px-8 pt-8 pb-4 max-phone:px-5 max-phone:pt-6">
          {children}
        </div>
      </SideBarInset>
    </SideBarProvider>
  );
};
