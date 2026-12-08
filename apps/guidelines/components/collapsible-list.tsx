"use client";

import {
  Collapsible,
  CollapsibleContent,
} from "@pcx-agency/design-system/components/collapsible";
import { useState } from "react";

import {
  listTriggerWords,
  projectsHeld,
  projectsShown,
} from "./collapsible-data";
import type { CollapsibleProject } from "./collapsible-data";
import { CollapsibleTriggerButton } from "./collapsible-trigger-button";
import { inWords } from "./opening-facts";
import { Readout } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The columns of a row: the name takes the room, the state and the date keep a width of their
// own, so they stand in one line down the list, in view or in the panel. On a phone the date
// gives way.
const columns =
  "grid grid-cols-[minmax(0,1fr)_8rem_6rem] items-baseline gap-x-8 max-phone:grid-cols-[minmax(0,1fr)_auto]";

// One row of the list of projects.
const ProjectLine = function ProjectLine({
  project,
}: {
  project: CollapsibleProject;
}) {
  return (
    <li className={`${columns} py-4`}>
      <span className="min-w-0 text-body text-ink">{project.name}</span>
      <span className="text-small text-muted-ink">{project.state}</span>
      <span className="text-end text-small text-muted-ink tabular-nums max-phone:hidden">
        {project.changed}
      </span>
    </li>
  );
};

// A list that shows more, as the projects screen of the tool holds it. The first rows always
// stand, and the rest wait in the panel, in the same columns. The trigger changes its words
// with the panel, and the number of rows shown is read out beside it.
export const CollapsibleList = function CollapsibleList() {
  const [isOpen, setIsOpen] = useState(false);
  const shown = projectsShown.length + (isOpen ? projectsHeld.length : 0);
  const all = projectsShown.length + projectsHeld.length;

  return (
    <Section
      id="list"
      title="List"
      text="A list that shows more rows on a press. The rows that wait are in the HTML, so a search finds them while they are hidden."
      head={
        <Readout label="Projects shown" className="mt-7">
          {inWords(shown)}
        </Readout>
      }>
      <ScreenHead
        title="Projects"
        text="Every project of the team, with the latest change first.">
        <span className="label whitespace-nowrap">{inWords(all)} projects</span>
      </ScreenHead>
      <div className={`${columns} dash-top py-3 label`}>
        <span>Name</span>
        <span>State</span>
        <span className="text-end max-phone:hidden">Changed</span>
      </div>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <ul className="dash-between dash-top">
          {projectsShown.map((project) => (
            <ProjectLine key={project.name} project={project} />
          ))}
        </ul>
        <CollapsibleContent>
          <ul className="dash-between dash-top">
            {projectsHeld.map((project) => (
              <ProjectLine key={project.name} project={project} />
            ))}
          </ul>
        </CollapsibleContent>
        <div className="dash-top pt-4">
          <CollapsibleTriggerButton
            variant="ghost"
            size="small"
            className="-ml-3.25">
            {isOpen ? listTriggerWords.open : listTriggerWords.closed}
          </CollapsibleTriggerButton>
        </div>
      </Collapsible>
    </Section>
  );
};
