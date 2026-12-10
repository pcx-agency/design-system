"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
} from "@pcx-agency/design-system/components/context-menu";
import { IconMore } from "@pcx-agency/design-system/components/icons";
import {
  Menu,
  MenuContent,
  MenuInner,
  MenuInnerContent,
  MenuInnerTrigger,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { Fragment, useState } from "react";

import {
  projectActions,
  projectArchive,
  projectRows,
} from "./context-menu-data";
import { pageRowClasses } from "./context-menu-page-row";
import { inWords } from "./opening-facts";
import { storyCounts } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList } from "./screen";
import { Section } from "./section";
import { shareActions, shareTrigger } from "./share-inner-menu-data";

type PropsForProjectRows = {
  project: string;
  onChoose: (action: string) => void;
};

// The rows of the menu of a project: its actions, an inner menu to share it, and the row that
// archives it apart from the rest. The context menu and the button at the end of the row show
// these same rows, so what a pointer can do the keyboard can do too.
const ProjectRows = function ProjectRows({
  project,
  onChoose,
}: PropsForProjectRows) {
  return (
    <Fragment>
      {projectActions.map((action) => (
        <MenuItem
          key={action}
          onClick={() => onChoose(`${action}: ${project}`)}>
          {action}
        </MenuItem>
      ))}
      <MenuInner>
        <MenuInnerTrigger>{shareTrigger}</MenuInnerTrigger>
        <MenuInnerContent>
          {shareActions.map((action) => (
            <MenuItem
              key={action}
              onClick={() => onChoose(`${action}: ${project}`)}>
              {action}
            </MenuItem>
          ))}
        </MenuInnerContent>
      </MenuInner>
      <MenuSeparator />
      <MenuItem onClick={() => onChoose(`${projectArchive}: ${project}`)}>
        {projectArchive}
      </MenuItem>
    </Fragment>
  );
};

// The projects of a team in the sample tool. The room inside the button at the end of a row is
// taken back outside it, so its dots end on the edge of the button over the list.
// A right-click on a row opens its menu at the
// pointer, and the button at the end of the row opens the same rows under it, so a person
// without a pointer reaches every action. The action chosen last is read out beside the list.
export const ContextMenuInUse = function ContextMenuInUse() {
  const [chosen, setChosen] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The projects of a team. The menu is a shortcut for a pointer, so every action in it also stands in the button at the end of the row."
      head={
        <Readout label="Last action" className="mt-7">
          {chosen}
        </Readout>
      }>
      <ScreenHead
        title="Projects"
        text={`The ${inWords(projectRows.length).toLowerCase()} projects due first, of the ${storyCounts.projects.words} your team runs.`}>
        <Button size="small" onClick={() => setChosen("New project")}>
          New project
        </Button>
      </ScreenHead>
      <ScreenList>
        {projectRows.map((project) => (
          <li key={project.name} className="py-2">
            <ContextMenu>
              <ContextMenuTrigger className={`${pageRowClasses} py-2`}>
                <span className="grid gap-1">
                  <span className="text-body text-ink">{project.name}</span>
                  <span className="text-small text-muted-ink">
                    {project.detail}
                  </span>
                </span>
                <Menu>
                  <MenuTrigger
                    render={
                      <Button
                        variant="ghost"
                        color="ink"
                        size="icon"
                        className="-mr-3"
                        aria-label={`Actions for ${project.name}`}
                      />
                    }>
                    <IconMore />
                  </MenuTrigger>
                  <MenuContent align="end">
                    <ProjectRows project={project.name} onChoose={setChosen} />
                  </MenuContent>
                </Menu>
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ProjectRows project={project.name} onChoose={setChosen} />
              </ContextMenuContent>
            </ContextMenu>
          </li>
        ))}
      </ScreenList>
    </Section>
  );
};
