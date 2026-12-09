"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Menu,
  MenuCheck,
  MenuGroup,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
} from "@pcx-agency/design-system/components/menu";
import {
  MenuBar,
  MenuBarContent,
  MenuBarTrigger,
} from "@pcx-agency/design-system/components/menu-bar";
import { useState } from "react";

import { sortings, studioProjects, studioWords } from "./menu-bar-data";
import { editMenu, fileMenu, helpMenu } from "./menu-bar-rows";
import { projectStory } from "./project-story";
import { Readouts } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

type Sorting = (typeof sortings)[number];

// The tool of the sample project: its menu bar over the list of its projects. The File, Edit
// and Help menus report what was chosen, and the View menu changes the list for real: it shows
// or hides the due days and sorts the projects by their due day or by their name. The action
// chosen last and the sorting are read out beside the tool. The bar is a live part, so the keys
// move along it and the pointer opens its neighbor once a menu is open.
export const MenuBarInUse = function MenuBarInUse() {
  const [chosen, setChosen] = useState<string>(readoutWords.none);
  const [isDueShown, setIsDueShown] = useState(true);
  const [sorting, setSorting] = useState<Sorting>(sortings[0]);

  const projects = [...studioProjects].sort((first, second) =>
    sorting === "Name" ? first.name.localeCompare(second.name) : 0,
  );
  const menus = [fileMenu, editMenu, helpMenu].map((build) =>
    build({ onChoose: setChosen }),
  );

  return (
    <Section
      id="in-use"
      title="In use"
      text="The projects of a studio, with a menu bar over the list. Choose a row of a menu and the action is read out, or change how the list shows."
      head={
        <Readouts
          className="mt-7"
          items={[
            { label: "Last action", value: chosen },
            { label: studioWords.sortBy, value: sorting },
            { label: studioWords.showDue, value: isDueShown ? "On" : "Off" },
          ]}
        />
      }>
      {/* The bar of the tool stands over its list, parted from it by a quiet line, as the
          Navigation menu page draws the bar of a website. */}
      <div className="mb-8 border-b border-line pb-4">
        <MenuBar label={projectStory.name.value}>
          {menus.map((menu) => (
            <Menu key={menu.name}>
              <MenuBarTrigger>{menu.name}</MenuBarTrigger>
              <MenuBarContent>{menu.rows()}</MenuBarContent>
            </Menu>
          ))}
          <Menu>
            <MenuBarTrigger>View</MenuBarTrigger>
            <MenuBarContent>
              <MenuGroup>
                <MenuLabel>Show</MenuLabel>
                <MenuCheck
                  checked={isDueShown}
                  onCheckedChange={(isOn) => setIsDueShown(isOn)}>
                  {studioWords.showDue}
                </MenuCheck>
              </MenuGroup>
              <MenuGroup>
                <MenuLabel>{studioWords.sortBy}</MenuLabel>
                <MenuRadioGroup
                  value={sorting}
                  onValueChange={(value) =>
                    setSorting(
                      sortings.find((entry) => entry === value) ?? sorting,
                    )
                  }>
                  {sortings.map((entry) => (
                    <MenuRadioItem key={entry} value={entry}>
                      {entry}
                    </MenuRadioItem>
                  ))}
                </MenuRadioGroup>
              </MenuGroup>
            </MenuBarContent>
          </Menu>
        </MenuBar>
      </div>
      <ScreenHead title={studioWords.title} text={studioWords.line}>
        <Button size="small" onClick={() => setChosen(studioWords.action)}>
          {studioWords.action}
        </Button>
      </ScreenHead>
      <ScreenList isLive>
        {projects.map((project) => (
          <ScreenRow key={project.name}>
            <span className="grid gap-1">
              <span className="text-body text-ink">{project.name}</span>
              <span className="text-small text-muted-ink">
                Led by {project.lead}
              </span>
            </span>
            {isDueShown ? (
              <span className="text-small text-muted-ink tabular-nums">
                Due {project.due}
              </span>
            ) : null}
          </ScreenRow>
        ))}
      </ScreenList>
    </Section>
  );
};
