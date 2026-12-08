"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@pcx-agency/design-system/components/sheet";
import { useState } from "react";

import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Facts, ScreenHead } from "./screen";
import { Section } from "./section";
import {
  contactTerm,
  sheetProjects,
  sheetInUseWords as words,
} from "./sheet-data";
import { ProjectRow } from "./sheet-project-row";

// The projects of a workspace, as a screen: a head with the count, then a row for each project
// with a button that opens its details in a sheet at the right, beside the list. The project
// opened last is read out.
export const SheetInUse = function SheetInUse() {
  const [opened, setOpened] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="Each row of the list of projects opens its details in a sheet beside the list, so a person reads them without leaving the page."
      head={
        <Readout label="Last details opened" className="mt-7">
          {opened}
        </Readout>
      }>
      <ScreenHead title={words.heading} text={words.quiet} />
      <ul className="dash-between dash-top">
        {sheetProjects.map((project) => (
          <ProjectRow key={project.name} project={project}>
            <Sheet
              onOpenChange={(isOpen) => {
                if (isOpen) {
                  setOpened(project.name);
                }
              }}>
              <SheetTrigger
                render={<Button size="small" variant="outline" color="ink" />}
                aria-label={`${words.trigger}: ${project.name}`}>
                {words.trigger}
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>{project.name}</SheetTitle>
                  <SheetDescription>{words.description}</SheetDescription>
                </SheetHeader>
                <Facts
                  items={[
                    { term: projectStory.type.label, value: project.type },
                    { term: "Owner", value: project.owner },
                    { term: projectStory.team.label, value: project.team },
                    {
                      term: contactTerm,
                      value: project.contact,
                    },
                    { term: "Last change", value: project.changed },
                  ]}
                />
                <SheetFooter>
                  <SheetClose render={<Button variant="ghost" color="ink" />}>
                    {words.close}
                  </SheetClose>
                  <SheetClose render={<Button />}>{words.open}</SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </ProjectRow>
        ))}
      </ul>
    </Section>
  );
};
