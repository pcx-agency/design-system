"use client";

import {
  IconClose,
  IconSearch,
} from "@pcx.agency/design-system/components/icons";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@pcx.agency/design-system/components/input-group";
import { Label } from "@pcx.agency/design-system/components/label";
import { useRef, useState } from "react";

import { teamProjects } from "./input-group-data";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

// A search bar over a list of projects. The icon says what the field is for, and a button
// clears it. The list narrows as the person types, and how many it shows is read out beside it.
// Each row is a project with its lead and its state under the name, as the other lists of
// projects show it.
export const InputGroupInUse = function InputGroupInUse() {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const { label, placeholder } = projectStory.search;
  const projects = teamProjects;
  const shown = projects.filter((project) =>
    project.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <Section
      id="in-use"
      title="In use"
      text="The projects of a team, with a search bar at the end of the head. The list narrows as the person types, and a button clears the search."
      head={
        <Readout label="Projects shown" className="mt-7">
          {`${shown.length === 0 ? "None" : inWords(shown.length)} of ${inWords(projects.length).toLowerCase()}`}
        </Readout>
      }>
      {/* Below the narrow width the search bar moves under the name and takes the full width,
          so its line ends where the list ends. */}
      <ScreenHead
        title="Projects"
        text="The projects shared with your team."
        isWideEnd>
        <div className="grid w-72 max-w-full max-narrow:w-full">
          <Label for="input-group-projects" className="sr-only">
            {label}
          </Label>
          <InputGroup>
            <InputGroupAddon>
              <IconSearch />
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
                  <IconClose />
                </InputGroupButton>
              </InputGroupAddon>
            )}
          </InputGroup>
        </div>
      </ScreenHead>
      <ScreenList>
        {shown.map((project) => (
          <ScreenRow key={project.name}>
            <span className="grid min-w-0 gap-1">
              <span className="text-body text-ink">{project.name}</span>
              <span className="text-small text-muted-ink">
                {`${project.lead}, ${project.state.toLowerCase()}`}
              </span>
            </span>
            <span className="shrink-0 text-small text-muted-ink tabular-nums">
              {`Updated ${project.updated}`}
            </span>
          </ScreenRow>
        ))}
        {shown.length === 0 ? (
          <li className="py-4">
            <p className="text-body text-ink">
              No project of your team has that name.
            </p>
            <p className="mt-1 text-small text-muted-ink">
              Check the spelling, or clear the search to see every project
              again.
            </p>
          </li>
        ) : null}
      </ScreenList>
    </Section>
  );
};
