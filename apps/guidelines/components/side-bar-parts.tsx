"use client";

import {
  Menu,
  MenuContent,
  MenuTrigger,
} from "@pcx.agency/design-system/components/menu";
import {
  SideBar,
  SideBarContent,
  SideBarGroup,
  SideBarGroupLabel,
  SideBarProvider,
} from "@pcx.agency/design-system/components/side-bar";
import { useState } from "react";
import type { ReactNode } from "react";

import { LayerHeld, stayInPlace } from "./layer-held";
import { Row } from "./row";
import { Section } from "./section";
import type { PieceKey } from "./side-bar-data";
import {
  groupNames,
  overviewRows,
  projectRows,
  sideBarLabel,
  sideBarPieces,
} from "./side-bar-data";
import {
  PersonFoot,
  SettingsItem,
  StudioRows,
  UserMenuRows,
  WorkspaceHead,
} from "./side-bar-navigation";

type PropsForShortSideBar = {
  // What the side bar shows, in a few words, such as "groups". It says it after its own name, so
  // no two side bars of the page share a name.
  name: string;
  // The height of the side bar, as a class: as tall as its rows and the two hairlines of its
  // box, so its rows never scroll.
  height: string;
  // Whether the side bar stands narrowed to its marks. It shows on a phone too, where a side
  // bar that narrows is a sheet, so the look can be seen at every width.
  isNarrowed?: boolean;
  children: ReactNode;
};

// A short side bar of the studio's tool, which can't close, in a box with a quiet line and the
// corner of a control, which plays its window. The box draws the only line, so the strong line
// of the side bar gives way to it.
const ShortSideBar = function ShortSideBar({
  name,
  height,
  isNarrowed = false,
  children,
}: PropsForShortSideBar) {
  return (
    <SideBarProvider
      open={!isNarrowed}
      className={`w-fit shrink-0 overflow-hidden rounded-control border border-line ${height}`}>
      <SideBar
        label={`${sideBarLabel}, ${name}`}
        collapsible={isNarrowed ? "icon" : "none"}
        className={isNarrowed ? "flex border-0" : "border-0"}>
        {children}
      </SideBar>
    </SideBarProvider>
  );
};

// The wash the row of the person keeps while the picture of its menu stands beside it.
const personOpen = "bg-ink/quiet text-ink";

// The user menu, shown open: the person at the foot of a short side bar, and the menu beside it,
// its foot on the foot of the row. While the menu is closed, a picture of it stands in the very
// place it opens, as the Menu page shows its panels. The row is live: a press opens the menu
// itself, and the picture goes once the menu stands. On a phone the picture stands under the
// side bar, where there is room for it.
const UserMenuShown = function UserMenuShown() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPictured, setIsPictured] = useState(true);
  return (
    <div className="relative h-65.5 w-128 max-w-full max-phone:h-128 max-phone:w-64">
      <ShortSideBar name="user menu" height="h-65.5">
        <SideBarContent>
          <SideBarGroup>
            <SideBarGroupLabel>{groupNames.projects}</SideBarGroupLabel>
            <StudioRows rows={projectRows.slice(0, 3)} current="studio" />
          </SideBarGroup>
        </SideBarContent>
        <PersonFoot
          open={isOpen}
          onOpenChange={(next) => {
            setIsOpen(next);
            if (!next) {
              setIsPictured(true);
            }
          }}
          onOpenChangeComplete={(next) => {
            if (next) {
              setIsPictured(false);
            }
          }}
          className={isPictured ? personOpen : ""}
        />
      </ShortSideBar>
      {isPictured ? (
        <div className="pointer-events-none absolute inset-0">
          <LayerHeld className="size-full max-phone:hidden">
            {(container) => (
              <Menu open modal={false}>
                {/* An unseen anchor where the row of the person stands, inside the line. */}
                <MenuTrigger
                  nativeButton={false}
                  render={
                    <span className="absolute bottom-3.25 left-3.25 h-12 w-58" />
                  }
                />
                <MenuContent
                  container={container}
                  collisionAvoidance={stayInPlace}
                  side="right"
                  align="end"
                  sideOffset={20}
                  className="max-h-none w-60">
                  <UserMenuRows />
                </MenuContent>
              </Menu>
            )}
          </LayerHeld>
          <div className="absolute top-68 left-0 hidden w-60 max-phone:block">
            <LayerHeld className="size-full">
              {(container) => (
                <Menu open modal={false}>
                  <MenuTrigger
                    nativeButton={false}
                    render={<span className="absolute top-0 left-0 h-0 w-60" />}
                  />
                  <MenuContent
                    container={container}
                    collisionAvoidance={stayInPlace}
                    sideOffset={0}
                    className="max-h-none w-60">
                    <UserMenuRows />
                  </MenuContent>
                </Menu>
              )}
            </LayerHeld>
          </div>
        </div>
      ) : null}
    </div>
  );
};

// What each row of the section shows: the piece, in a short side bar of the studio's tool.
const pieceFor: Record<PieceKey, () => ReactNode> = {
  header: () => (
    <ShortSideBar name="header" height="h-45.5">
      <WorkspaceHead />
      <SideBarContent>
        <SideBarGroup>
          <StudioRows rows={overviewRows.slice(0, 2)} current="overview" />
        </SideBarGroup>
      </SideBarContent>
    </ShortSideBar>
  ),
  groups: () => (
    <ShortSideBar name="groups" height="h-73.5">
      <SideBarContent>
        <SideBarGroup>
          <StudioRows rows={overviewRows} current="inbox" hasCounts />
        </SideBarGroup>
        <SideBarGroup>
          <SideBarGroupLabel>{groupNames.projects}</SideBarGroupLabel>
          <StudioRows rows={projectRows.slice(0, 2)} />
        </SideBarGroup>
      </SideBarContent>
    </ShortSideBar>
  ),
  actions: () => (
    <ShortSideBar name="counts and actions" height="h-57.5">
      <SideBarContent>
        <SideBarGroup>
          <SideBarGroupLabel>{groupNames.projects}</SideBarGroupLabel>
          <StudioRows
            rows={projectRows}
            current="clinic"
            hasCounts
            hasActions
            isFirstActionHeld
          />
        </SideBarGroup>
      </SideBarContent>
    </ShortSideBar>
  ),
  inner: () => (
    <ShortSideBar name="inner list" height="h-50.5">
      <SideBarContent>
        <SideBarGroup>
          <SettingsItem current="team" isOpen />
        </SideBarGroup>
      </SideBarContent>
    </ShortSideBar>
  ),
  user: () => <UserMenuShown />,
  narrowed: () => (
    <div className="flex items-start gap-8">
      {[false, true].map((isNarrowed) => (
        <div
          key={String(isNarrowed)}
          className={isNarrowed ? "" : "max-phone:hidden"}>
          <ShortSideBar
            name={isNarrowed ? "narrowed to icons" : "open"}
            height="h-109.5"
            isNarrowed={isNarrowed}>
            <WorkspaceHead />
            <SideBarContent>
              <SideBarGroup>
                <StudioRows rows={overviewRows.slice(0, 2)} />
              </SideBarGroup>
              <SideBarGroup>
                <SideBarGroupLabel>{groupNames.projects}</SideBarGroupLabel>
                <StudioRows rows={projectRows.slice(0, 3)} current="studio" />
              </SideBarGroup>
            </SideBarContent>
            <PersonFoot />
          </ShortSideBar>
        </div>
      ))}
    </div>
  ),
};

// The parts of the side bar, each in a short side bar of its own: the head with the studio,
// the groups with their labels, the counts and the actions of the projects, the inner list of
// the settings, and the person at the foot with the user menu shown open. Each is live.
export const SideBarParts = function SideBarParts() {
  return (
    <Section
      id="parts"
      title="Parts"
      text="What a side bar is made of, from its head to its foot. Each part stands in a short side bar of the studio's tool, and each one is live.">
      <ul className="dash-between">
        {sideBarPieces.map((piece) => (
          <Row
            key={piece.key}
            width="full"
            name={piece.name}
            description={piece.description}
            code={piece.code}>
            {pieceFor[piece.key]()}
          </Row>
        ))}
      </ul>
    </Section>
  );
};
