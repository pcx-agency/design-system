"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { IconSearch } from "@pcx-agency/design-system/components/icons";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@pcx-agency/design-system/components/input-group";
import { Label } from "@pcx-agency/design-system/components/label";
import {
  MenuGroup,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
} from "@pcx-agency/design-system/components/menu";
import { Fragment } from "react";

import {
  ExampleIconArrowRight,
  ExampleIconFolderOpen,
  ExampleIconTrash,
} from "./example-icons";
import { iconsInUse } from "./iconography-data";
import { MenuShown } from "./menu-shown";
import { Section } from "./section";
import { StageCase } from "./stage-case";
import { actionIcons, projectMarks } from "./story-marks";

const { button, field, menu } = iconsInUse;

const ShareIcon = actionIcons.share;
const InviteIcon = actionIcons.invite;
const SettingsIcon = actionIcons.settings;
const DuplicateIcon = actionIcons.duplicate;
const ExportIcon = actionIcons.export;

// The id of the search field, for its label.
const inputForSearch = "iconography-search";

// The size of the box of the menu: its trigger of 32 pixels, the 8 pixels under it, and a
// panel of six rows of 40, two separators of 10, and 10 of padding and line. The Menu's
// measures set them.
const menuBox = "h-[310px] w-60";

// The head of the project, with its actions: two buttons with an icon before the label, one
// with only an icon and its name, and the main action with its icon after the label, as it
// leads on. The actions stand in a row under the head, and wrap on a phone.
const SceneButtons = function SceneButtons() {
  return (
    <div className="w-full">
      <div className="min-w-0">
        <p className="text-heading text-ink">{button.title}</p>
        <p className="mt-1 text-small text-pretty text-muted-ink">
          {button.line}
        </p>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-2 dash-top pt-6">
        <Button type="button" variant="outline" color="ink">
          <ShareIcon data-icon="inline-start" />
          {button.share}
        </Button>
        <Button type="button" variant="ghost" color="ink">
          <InviteIcon data-icon="inline-start" />
          {button.invite}
        </Button>
        <Button
          type="button"
          variant="ghost"
          color="ink"
          size="icon"
          aria-label={button.settings}>
          <SettingsIcon />
        </Button>
        <Button type="button">
          {button.publish}
          <ExampleIconArrowRight data-icon="inline-end" />
        </Button>
      </div>
    </div>
  );
};

// The search of the projects, a moment after a name is typed: the count under the field, then
// the projects it found, each with the mark of its kind, under way or handed over.
const SceneField = function SceneField() {
  return (
    <div className="w-full">
      <Label for={inputForSearch}>{field.label}</Label>
      <InputGroup className="mt-2">
        <InputGroupAddon>
          <IconSearch />
        </InputGroupAddon>
        <InputGroupInput
          id={inputForSearch}
          type="search"
          autoComplete="off"
          defaultValue={field.typed}
        />
      </InputGroup>
      <p className="mt-3 text-small text-muted-ink">{field.count}</p>
      <ul className="mt-4 dash-between dash-top">
        {field.projects.map((project) => {
          const Mark = projectMarks[project.type];
          return (
            <li
              key={project.name}
              className="flex items-center justify-between gap-6 py-3 last:pb-0">
              <p className="flex min-w-0 items-center gap-2 text-body font-semi-bold text-ink">
                <Mark className={`shrink-0 ${field.sizeClass}`} />
                <span className="truncate">{project.name}</span>
              </p>
              <p className="shrink-0 text-small text-muted-ink">
                {project.end}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const { rows } = menu;

// The menu of a project, held open: the rows that open and copy it with their keys, the rows
// that share it, and last, under a line, the row that deletes it, in the color of that look.
const SceneMenu = function SceneMenu() {
  return (
    <div className="flex justify-center">
      <MenuShown trigger={menu.trigger} box={menuBox} panel="w-60">
        {() => (
          <Fragment>
            <MenuGroup>
              <MenuItem aria-keyshortcuts={rows.open.keysNamed}>
                <ExampleIconFolderOpen />
                {rows.open.name}
                <MenuShortcut>{rows.open.keys}</MenuShortcut>
              </MenuItem>
              <MenuItem aria-keyshortcuts={rows.duplicate.keysNamed}>
                <DuplicateIcon />
                {rows.duplicate.name}
                <MenuShortcut>{rows.duplicate.keys}</MenuShortcut>
              </MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuItem>
                <ShareIcon />
                {rows.share.name}
              </MenuItem>
              <MenuItem>
                <InviteIcon />
                {rows.invite.name}
              </MenuItem>
              <MenuItem>
                <ExportIcon />
                {rows.export.name}
              </MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuItem
              variant="deleting"
              aria-keyshortcuts={rows.delete.keysNamed}>
              <ExampleIconTrash />
              {rows.delete.name}
              <MenuShortcut>{rows.delete.keys}</MenuShortcut>
            </MenuItem>
          </Fragment>
        )}
      </MenuShown>
    </div>
  );
};

// Three parts of the package, each the subject of a scene of the sample tool, with its icons at
// the size the part gives them. Each case names the gap between an icon and its words, from the
// measures of its part, and gives the main line of its code to copy.
export const IconographyInUse = function IconographyInUse() {
  return (
    <Section
      id="in-use"
      title="In use"
      text="Three parts of the design system, each with icons at the size the part gives them. Each names the gap between an icon and its words.">
      <ul className="dash-between">
        <StageCase
          name={button.name}
          description={button.description}
          value={button.value}
          detail={button.detail}
          code={button.code}
          width="large"
          isCodeBelow>
          <SceneButtons />
        </StageCase>
        <StageCase
          name={field.name}
          description={field.description}
          value={field.value}
          detail={field.detail}
          code={field.code}
          isPicture
          isCodeBelow>
          <SceneField />
        </StageCase>
        <StageCase
          name={menu.name}
          description={menu.description}
          value={menu.value}
          detail={menu.detail}
          code={menu.code}
          isCodeBelow>
          <SceneMenu />
        </StageCase>
      </ul>
    </Section>
  );
};
