"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx-agency/design-system/components/toggle-group";
import { useState } from "react";

import { inWords } from "./opening-facts";
import { pastProjects, storyCounts, storyProjects } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

const { studio, coffee } = storyProjects;
const { garden, bike } = pastProjects;

type Status = "active" | "done";

// Two projects the team runs and two it handed over, with who leads each one and when it is
// due or was done.
const projects: readonly { name: string; line: string; status: Status }[] = [
  {
    name: studio.name,
    line: `${studio.lead}, due ${studio.due}`,
    status: "active",
  },
  {
    name: coffee.name,
    line: `${coffee.lead}, due ${coffee.due}`,
    status: "active",
  },
  {
    name: garden.name,
    line: `${garden.lead}, done on ${garden.done}`,
    status: "done",
  },
  {
    name: bike.name,
    line: `${bike.lead}, done on ${bike.done}`,
    status: "done",
  },
];

// How many rows each choice of the filter shows, in words.
const shownWords = function shownWords(status: Status): string {
  return inWords(
    projects.filter((project) => project.status === status).length,
  ).toLowerCase();
};

// What the head says under the name, for each choice of the filter.
const lines: Record<Status, string> = {
  active: `The ${shownWords("active")} projects due first of the ${storyCounts.projects.words} your team runs now.`,
  done: `The ${shownWords("done")} projects your team handed over last, with the newest at the top.`,
};

// A filter over a list of projects. One choice at a time. Pressing the one that is on would
// leave nothing chosen, so the filter keeps the last choice. The project opened last is read
// out beside the list.
export const ToggleGroupInUse = function ToggleGroupInUse() {
  const [filter, setFilter] = useState<string[]>(["active"]);
  const [opened, setOpened] = useState<string>(readoutWords.none);
  const status: Status = filter[0] === "done" ? "done" : "active";
  const shown = projects.filter((project) => project.status === status);
  const open = function open(name: string) {
    return () => setOpened(name);
  };
  const change = function change(next: string[]) {
    if (next.length > 0) {
      setFilter(next);
    }
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="A filter above a list of projects. The group chooses which rows the list shows, and keeps one choice on."
      head={
        <Readout label="Last opened" className="mt-7">
          {opened}
        </Readout>
      }>
      <ScreenHead title="Projects" text={lines[status]} isLive>
        <ToggleGroup
          value={filter}
          onValueChange={change}
          aria-label="Show projects">
          <ToggleGroupItem value="active">Active</ToggleGroupItem>
          <ToggleGroupItem value="done">Done</ToggleGroupItem>
        </ToggleGroup>
      </ScreenHead>
      <ScreenList isLive>
        {shown.map((project) => (
          <ScreenRow key={project.name} gap={4}>
            <div className="min-w-0">
              <p className="text-body text-ink">{project.name}</p>
              <p className="mt-1 text-small text-muted-ink">{project.line}</p>
            </div>
            {/* The room inside the button is taken back outside it, so its word ends on the
                edge of the filter over the list. */}
            <Button
              variant="ghost"
              size="small"
              className="-mr-3.25"
              aria-label={`Open ${project.name}`}
              onClick={open(project.name)}>
              Open
            </Button>
          </ScreenRow>
        ))}
      </ScreenList>
    </Section>
  );
};
