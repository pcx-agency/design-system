"use client";

import { Avatar } from "@pcx.agency/design-system/components/avatar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@pcx.agency/design-system/components/collapsible";
import { IconCalendar } from "@pcx.agency/design-system/components/icons";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuInner,
  MenuInnerContent,
  MenuInnerTrigger,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "@pcx.agency/design-system/components/menu";
import type { MenuProps } from "@pcx.agency/design-system/components/menu";
import {
  SideBarAction,
  SideBarButton,
  SideBarContent,
  SideBarCount,
  SideBarFooter,
  SideBarGroup,
  SideBarGroupLabel,
  SideBarHeader,
  SideBarInnerList,
  SideBarItem,
  SideBarLink,
  SideBarList,
  useSideBar,
} from "@pcx.agency/design-system/components/side-bar";
import { Fragment, useState } from "react";
import type { MouseEvent } from "react";

import { PersonAvatar } from "./avatar-person";
import {
  ExampleIconArchive,
  ExampleIconBell,
  ExampleIconCoffee,
  ExampleIconHouse,
  ExampleIconInbox,
  ExampleIconLogOut,
  ExampleIconMail,
  ExampleIconPenLine,
  ExampleIconPeople,
  ExampleIconPerson,
  ExampleIconPlus,
  ExampleIconShapes,
  ExampleIconStethoscope,
} from "./example-icons";
import type { RowSymbol, SideBarRow } from "./side-bar-data";
import {
  clientRows,
  groupNames,
  overviewRows,
  projectMenu,
  projectRows,
  settingRows,
  sessionPerson,
  userMenu,
  workspace,
  workspaceMenu,
} from "./side-bar-data";
import { actionIcons, projectMarks } from "./story-marks";

type PropsForRowMark = { mark: RowSymbol };

// The mark at the start of a row: a project takes the mark of its type and a setting the icon of
// its action, from the marks of the story, and every other row an example icon of the website.
// Every kind has a mark of its own, so no two rows of a side bar show the same one.
export const RowMark = function RowMark({ mark }: PropsForRowMark) {
  switch (mark) {
    case "overview": {
      return <ExampleIconHouse />;
    }
    case "inbox": {
      return <ExampleIconInbox />;
    }
    case "calendar": {
      return <IconCalendar />;
    }
    case "website": {
      const Mark = projectMarks.website;
      return <Mark />;
    }
    case "store": {
      const Mark = projectMarks["online-store"];
      return <Mark />;
    }
    case "web-application": {
      const Mark = projectMarks["web-application"];
      return <Mark />;
    }
    case "phone-application": {
      const Mark = projectMarks["iphone-application"];
      return <Mark />;
    }
    case "coffee-shop": {
      return <ExampleIconCoffee />;
    }
    case "clinic": {
      return <ExampleIconStethoscope />;
    }
    case "writer": {
      return <ExampleIconPenLine />;
    }
    case "settings": {
      return <actionIcons.settings />;
    }
    case "profile": {
      return <ExampleIconPerson />;
    }
    case "notifications": {
      return <ExampleIconBell />;
    }
    case "theme": {
      return <actionIcons.theme />;
    }
    case "team": {
      return <ExampleIconPeople />;
    }
    case "updates": {
      return <ExampleIconMail />;
    }
  }
};

// A press on a row of an example keeps its page: the example only hears which row it was.
const keepPage = function keepPage(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
};

type PropsForRowCount = { count: number };

// The count of the tasks still open, at the end of a row. A screen reader hears what it counts.
export const RowCount = function RowCount({ count }: PropsForRowCount) {
  return (
    <SideBarCount>
      {count}
      <span className="sr-only"> open tasks</span>
    </SideBarCount>
  );
};

// The tile of the studio: the mark of shapes in a square Avatar in Electric Blue, whose line
// and mark take the ink of that blue, as a tile in a brand color does.
export const StudioTile = function StudioTile() {
  return (
    <Avatar size="small" shape="square" color="electric-blue">
      <ExampleIconShapes className="text-(color:--avatar-ink)" />
    </Avatar>
  );
};

type PropsForMenuRows = {
  onAction?: (key: string) => void;
};

// The rows of the menu of the studio, in the head of the side bar.
export const WorkspaceMenuRows = function WorkspaceMenuRows({
  onAction,
}: PropsForMenuRows) {
  return (
    <Fragment>
      <MenuGroup>
        <MenuLabel>{workspaceMenu.label}</MenuLabel>
        <MenuItem onClick={() => onAction?.("invite")}>
          <actionIcons.invite />
          {workspaceMenu.rows[0].name}
        </MenuItem>
        <MenuItem onClick={() => onAction?.("studio-settings")}>
          <actionIcons.settings />
          {workspaceMenu.rows[1].name}
        </MenuItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem onClick={() => onAction?.(workspaceMenu.last.key)}>
        <ExampleIconPlus />
        {workspaceMenu.last.name}
      </MenuItem>
    </Fragment>
  );
};

type PropsForWorkspaceHead = PropsForMenuRows & {
  // Classes for the row, where an example holds it in a state.
  className?: string;
};

// The head of the side bar: the studio, which opens its menu under the row, as wide as the row.
export const WorkspaceHead = function WorkspaceHead({
  onAction,
  className,
}: PropsForWorkspaceHead) {
  return (
    <SideBarHeader>
      <Menu>
        <MenuTrigger
          render={
            <SideBarButton
              size="large"
              mark={<StudioTile />}
              detail={workspace.detail}
              className={className}
            />
          }>
          {workspace.name}
        </MenuTrigger>
        <MenuContent className="w-(--anchor-width)">
          <WorkspaceMenuRows onAction={onAction} />
        </MenuContent>
      </Menu>
    </SideBarHeader>
  );
};

// The person at the head of the user menu: the avatar, the name and the role, close together.
const PersonInMenu = function PersonInMenu() {
  return (
    <div className="flex items-center gap-3 px-3 py-2">
      <PersonAvatar person={sessionPerson} size="small" isNamed={false} />
      <div className="grid min-w-0 text-small">
        <span className="truncate font-semi-bold text-ink">
          {sessionPerson.name}
        </span>
        <span className="truncate text-muted-ink">{sessionPerson.role}</span>
      </div>
    </div>
  );
};

type PropsForUserMenuRows = PropsForMenuRows & {
  // The chosen theme, held by a part that stays mounted: the rows go while the menu is closed,
  // and a choice held there outlives a close. Without it the rows hold the theme themselves.
  theme?: string;
  onThemeChange?: (theme: string) => void;
};

// The rows of the user menu: the person at its head, the account, the notifications and the
// theme, and signing out last, under a line.
export const UserMenuRows = function UserMenuRows({
  onAction,
  theme: themeGiven,
  onThemeChange,
}: PropsForUserMenuRows) {
  const [themeOwn, setThemeOwn] = useState<string>(
    userMenu.theme.choices[0].value,
  );
  const theme = themeGiven ?? themeOwn;
  return (
    <Fragment>
      <PersonInMenu />
      <MenuSeparator />
      <MenuItem onClick={() => onAction?.(userMenu.rows[0].key)}>
        <ExampleIconPerson />
        {userMenu.rows[0].name}
      </MenuItem>
      <MenuItem onClick={() => onAction?.(userMenu.rows[1].key)}>
        <ExampleIconBell />
        {userMenu.rows[1].name}
      </MenuItem>
      <MenuInner>
        <MenuInnerTrigger>
          <actionIcons.theme />
          {userMenu.theme.name}
        </MenuInnerTrigger>
        <MenuInnerContent>
          <MenuRadioGroup
            value={theme}
            onValueChange={(value: string) => {
              setThemeOwn(value);
              onThemeChange?.(value);
              onAction?.(
                userMenu.theme.choices.find((choice) => choice.value === value)
                  ?.name ?? value,
              );
            }}>
            {userMenu.theme.choices.map((choice) => (
              <MenuRadioItem key={choice.value} value={choice.value}>
                {choice.name}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuInnerContent>
      </MenuInner>
      <MenuSeparator />
      <MenuItem onClick={() => onAction?.(userMenu.last.key)}>
        <ExampleIconLogOut />
        {userMenu.last.name}
      </MenuItem>
    </Fragment>
  );
};

type PropsForPersonFoot = PropsForMenuRows &
  Pick<MenuProps, "open" | "onOpenChange" | "onOpenChangeComplete"> & {
    // Classes for the row, where an example holds it in a state.
    className?: string;
  };

// The foot of the side bar: the person, which opens the user menu beside the side bar, 8 pixels
// past its edge, the foot of the menu on the foot of the row. In the sheet of a phone there is
// no room beside it, so it opens above.
export const PersonFoot = function PersonFoot({
  onAction,
  open,
  onOpenChange,
  onOpenChangeComplete,
  className,
}: PropsForPersonFoot) {
  const { isPhone } = useSideBar();
  // The foot stays mounted while its menu is closed, so it holds the chosen theme.
  const [theme, setTheme] = useState<string>(userMenu.theme.choices[0].value);
  return (
    <SideBarFooter>
      <Menu
        open={open}
        onOpenChange={onOpenChange}
        onOpenChangeComplete={onOpenChangeComplete}>
        <MenuTrigger
          render={
            <SideBarButton
              size="large"
              mark={
                <PersonAvatar
                  person={sessionPerson}
                  size="small"
                  isNamed={false}
                />
              }
              detail={sessionPerson.role}
              className={className}
            />
          }>
          {sessionPerson.name}
        </MenuTrigger>
        <MenuContent
          side={isPhone ? "top" : "right"}
          align={isPhone ? "start" : "end"}
          sideOffset={isPhone ? 8 : 20}
          className="w-60">
          <UserMenuRows
            onAction={onAction}
            theme={theme}
            onThemeChange={setTheme}
          />
        </MenuContent>
      </Menu>
    </SideBarFooter>
  );
};

type PropsForStudioRows = {
  rows: readonly SideBarRow[];
  current?: string;
  hasCounts?: boolean;
  // Whether each row has the action that opens the menu of its project.
  hasActions?: boolean;
  onOpen?: (key: string) => void;
  onAction?: (key: string) => void;
  // Classes for the first row, where an example holds it in a state.
  firstHeld?: string;
  // Whether the action of the first row shows, held as it is under the pointer.
  isFirstActionHeld?: boolean;
};

// A row held as it is under the pointer with its action showing: its wash, its ink, and its
// count given way to the action.
const actionShown =
  "bg-ink/quiet text-ink [&_[data-slot=side-bar-end]]:opacity-0";

// The rows of one list, each a real link with its mark, its count where the list has them, and
// the action of its project where the list has them.
export const StudioRows = function StudioRows({
  rows,
  current,
  hasCounts = false,
  hasActions = false,
  onOpen,
  onAction,
  firstHeld = "",
  isFirstActionHeld = false,
}: PropsForStudioRows) {
  return (
    <SideBarList>
      {rows.map((row, index) => (
        <SideBarItem key={row.key}>
          <SideBarLink
            href={`#${row.key}`}
            mark={<RowMark mark={row.mark} />}
            end={
              hasCounts && row.count !== undefined ? (
                <RowCount count={row.count} />
              ) : undefined
            }
            isCurrent={row.key === current}
            className={
              index === 0 ? (isFirstActionHeld ? actionShown : firstHeld) : ""
            }
            onClick={(event: MouseEvent<HTMLAnchorElement>) => {
              keepPage(event);
              onOpen?.(row.key);
            }}>
            {row.name}
          </SideBarLink>
          {hasActions ? (
            <Menu>
              <MenuTrigger
                render={
                  <SideBarAction
                    label={`More for ${row.name}`}
                    className={
                      index === 0 && isFirstActionHeld ? "opacity-100" : ""
                    }
                  />
                }
              />
              {/* Beside the side bar, as the user menu opens: 8 pixels from the action to the end
                  of its row, 12 of room and the line of the side bar, then seven pixels of air. */}
              <MenuContent side="right" align="start" sideOffset={28}>
                <MenuItem onClick={() => onAction?.(projectMenu[0].key)}>
                  <actionIcons.share />
                  {projectMenu[0].name}
                </MenuItem>
                <MenuItem onClick={() => onAction?.(projectMenu[1].key)}>
                  <actionIcons.copy />
                  {projectMenu[1].name}
                </MenuItem>
                <MenuSeparator />
                <MenuItem onClick={() => onAction?.(projectMenu[2].key)}>
                  <ExampleIconArchive />
                  {projectMenu[2].name}
                </MenuItem>
              </MenuContent>
            </Menu>
          ) : null}
        </SideBarItem>
      ))}
    </SideBarList>
  );
};

type PropsForSettingsItem = {
  current?: string;
  isOpen?: boolean;
  onOpen?: (key: string) => void;
};

// The settings, a row that opens its inner list: the general settings, the team and the email
// updates of the studio.
export const SettingsItem = function SettingsItem({
  current,
  isOpen = false,
  onOpen,
}: PropsForSettingsItem) {
  return (
    <SideBarList>
      <SideBarItem>
        <Collapsible defaultOpen={isOpen}>
          <CollapsibleTrigger
            render={<SideBarButton mark={<RowMark mark="settings" />} />}>
            {groupNames.settings}
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SideBarInnerList>
              {settingRows.map((row) => (
                <SideBarItem key={row.key}>
                  <SideBarLink
                    href={`#${row.key}`}
                    isCurrent={row.key === current}
                    onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                      keepPage(event);
                      onOpen?.(row.key);
                    }}>
                    {row.name}
                  </SideBarLink>
                </SideBarItem>
              ))}
            </SideBarInnerList>
          </CollapsibleContent>
        </Collapsible>
      </SideBarItem>
    </SideBarList>
  );
};

type PropsForStudioNavigation = {
  // The short form holds the head, the projects and the person. The full form adds the inbox
  // and the calendar, the counts and the actions, the clients and the settings with their
  // inner list. The figure holds three projects between the head and the person.
  form: "figure" | "short" | "full";
  // The key of the page a person is on.
  current?: string;
  // Whether the inner list of the settings starts open.
  isSettingsOpen?: boolean;
  onOpen?: (key: string) => void;
  onAction?: (key: string) => void;
};

// The navigation of the studio's tool, inside a side bar: the studio in the head, the groups in
// the body, and the person in the foot. Every example of the page shows this one tool.
export const StudioNavigation = function StudioNavigation({
  form,
  current,
  isSettingsOpen = false,
  onOpen,
  onAction,
}: PropsForStudioNavigation) {
  const isFull = form === "full";
  const isFigure = form === "figure";
  return (
    <Fragment>
      <WorkspaceHead onAction={onAction} />
      <SideBarContent>
        {isFigure ? null : (
          <SideBarGroup>
            <StudioRows
              rows={isFull ? overviewRows : overviewRows.slice(0, 1)}
              current={current}
              hasCounts={isFull}
              onOpen={onOpen}
            />
          </SideBarGroup>
        )}
        <SideBarGroup>
          <SideBarGroupLabel>{groupNames.projects}</SideBarGroupLabel>
          <StudioRows
            rows={isFigure ? projectRows.slice(0, 3) : projectRows}
            current={current}
            hasCounts={!isFigure}
            hasActions={isFull}
            onOpen={onOpen}
            onAction={onAction}
          />
        </SideBarGroup>
        {isFull ? (
          <SideBarGroup>
            <SideBarGroupLabel>{groupNames.clients}</SideBarGroupLabel>
            <StudioRows rows={clientRows} current={current} onOpen={onOpen} />
          </SideBarGroup>
        ) : null}
        {isFull ? (
          <SideBarGroup className="mt-auto">
            <SettingsItem
              current={current}
              isOpen={isSettingsOpen}
              onOpen={onOpen}
            />
          </SideBarGroup>
        ) : null}
      </SideBarContent>
      <PersonFoot onAction={onAction} />
    </Fragment>
  );
};
