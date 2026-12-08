"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx-agency/design-system/components/toggle-group";
import { useState } from "react";

import { editorName, nextEditorName, ownerName } from "./project-people";
import { Readout } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";

type Status = "active" | "done";

// The projects of the team, with who leads each one and when it is due or was done.
const projects: readonly { name: string; line: string; status: Status }[] = [
  {
    name: "Studio website",
    line: `${ownerName}, due June 12`,
    status: "active",
  },
  {
    name: "Coffee shop store",
    line: `${editorName}, due July 4`,
    status: "active",
  },
  {
    name: "Garden planner",
    line: `${nextEditorName}, done on April 20`,
    status: "done",
  },
  {
    name: "Bike repair shop",
    line: `${editorName}, done on March 8`,
    status: "done",
  },
];

// What the head says under the name, for each choice of the filter.
const lines: Record<Status, string> = {
  active:
    "The projects your team is working on now, with the one due first at the top.",
  done: "The projects your team has handed over, with the one done last at the top.",
};

// A filter over a list of projects. One choice at a time. Pressing the one that is on would
// leave nothing chosen, so the filter keeps the last choice. The project opened last is read
// out beside the list.
export const ToggleGroupInUse = function ToggleGroupInUse() {
  const [filter, setFilter] = useState<string[]>(["active"]);
  const [opened, setOpened] = useState("None yet");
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
      <ul className="dash-between dash-top" aria-live="polite">
        {shown.map((project) => (
          <li
            key={project.name}
            className="flex items-center justify-between gap-4 py-4">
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
          </li>
        ))}
      </ul>
    </Section>
  );
};
