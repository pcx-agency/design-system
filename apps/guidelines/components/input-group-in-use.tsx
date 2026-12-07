"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@pcx-agency/design-system/components/input-group";
import { Label } from "@pcx-agency/design-system/components/label";
import { Search, X } from "lucide-react";
import { useRef, useState } from "react";

import { projectStory } from "./project-story";
import { Section } from "./section";

// A search bar over a list of projects. The mark says what the field is for, and a button
// clears it. The list narrows as the person types, and its count is read out.
export const InputGroupInUse = function InputGroupInUse() {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const { label, placeholder, projects } = projectStory.search;
  const shown = projects.filter((project) =>
    project.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <Section
      id="in-use"
      title="In use"
      text="A search bar above the list of projects. The list narrows as the person types.">
      <div className="grid max-w-md gap-2">
        <Label for="input-group-projects">{label}</Label>
        <InputGroup>
          <InputGroupAddon>
            <Search aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput
            ref={input}
            id="input-group-projects"
            type="search"
            autoComplete="off"
            placeholder={placeholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query === "" ? null : (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon"
                variant="ghost"
                aria-label="Clear the search"
                onClick={() => {
                  // The button leaves with the words it clears, so the focus goes back to
                  // the input first.
                  input.current?.focus();
                  setQuery("");
                }}>
                <X aria-hidden="true" />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
      </div>
      <p className="mt-6 label tabular-nums" aria-live="polite">
        {shown.length} of {projects.length} projects
      </p>
      <ul className="mt-4 dash-between">
        {shown.map((project) => (
          <li
            key={project}
            className="py-4 text-heading text-ink first:pt-0 last:pb-0">
            {project}
          </li>
        ))}
      </ul>
    </Section>
  );
};
