"use client";

import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx-agency/design-system/components/toggle-group";
import { useState } from "react";

import { Section } from "./section";

type Status = "active" | "done";

const projects: readonly { name: string; status: Status }[] = [
  { name: "Homepage design", status: "active" },
  { name: "Pricing page", status: "done" },
  { name: "Contact form", status: "active" },
  { name: "Search results", status: "done" },
];

// A filter over a list. One choice at a time. Pressing the one that is on would leave
// nothing chosen, so the filter keeps the last choice.
export const ToggleGroupInUse = function ToggleGroupInUse() {
  const [filter, setFilter] = useState<string[]>(["active"]);
  const [status] = filter;
  const shown = projects.filter((project) => project.status === status);
  const change = function change(next: string[]) {
    if (next.length > 0) {
      setFilter(next);
    }
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="A filter above a list. The group chooses which rows the list shows.">
      <ToggleGroup
        size="small"
        value={filter}
        onValueChange={change}
        aria-label="Show">
        <ToggleGroupItem value="active">Active</ToggleGroupItem>
        <ToggleGroupItem value="done">Done</ToggleGroupItem>
      </ToggleGroup>
      <ul className="mt-8 dash-between" aria-live="polite">
        {shown.map((project) => (
          <li
            key={project.name}
            className="flex items-baseline justify-between gap-4 py-4 text-heading text-ink first:pt-0 last:pb-0">
            {project.name}
            <span className="label">{project.status}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
};
