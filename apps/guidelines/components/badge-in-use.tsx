"use client";

import { Badge } from "@pcx.agency/design-system/components/badge";
import { Button } from "@pcx.agency/design-system/components/button";
import { useState } from "react";

import {
  projectListWords as words,
  projectMoved,
  projectSteps,
  projectsForBadge,
} from "./badge-data";
import type { ProjectState } from "./badge-data";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";
import { stateOf } from "./table-data";

type States = Readonly<Record<string, ProjectState>>;

// Every project in the state the story gives it.
const startStates: States = Object.fromEntries(
  projectsForBadge.map((project) => [project.name, project.state]),
);

// The projects screen of the sample tool: each project the team runs, with the day it is due
// and its lead, and a badge that says its state in the word and the color the Table gives it.
// The button at the end of a row moves its project to the next state, and the badge follows.
// The end of every row is as wide as the widest, so the badges stand in one column whatever the
// word of the button. Below the narrow width the badge and the button stand under the words, at
// the two ends of the row. Nothing leaves the page: the change made last is read out beside the
// screen.
export const BadgeInUse = function BadgeInUse() {
  const [states, setStates] = useState<States>(startStates);
  const [last, setLast] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The projects of the team, each with a badge that says its state. A button at the end of each row moves the project to its next state."
      head={
        <Readout label={words.label} className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead title={words.title} text={words.line} />
      <ScreenList>
        {projectsForBadge.map((project) => {
          const state = states[project.name] ?? project.state;
          const badge = stateOf(state);
          const step = projectSteps[state];
          return (
            <ScreenRow key={project.name} isWideEnd>
              <span className="grid min-w-0">
                <span className="text-body text-ink">{project.name}</span>
                <span className="text-small text-muted-ink">
                  {project.line}
                </span>
              </span>
              <span className="flex shrink-0 items-center justify-between gap-6 narrow:w-64">
                <Badge color={badge.color} point>
                  {badge.name}
                </Badge>
                <Button
                  variant="ghost"
                  color="ink"
                  size="small"
                  className="-mr-3"
                  aria-label={`${step.action}: ${project.name}`}
                  onClick={() => {
                    setStates({ ...states, [project.name]: step.next });
                    setLast(projectMoved(project.name, step.next));
                  }}>
                  {step.action}
                </Button>
              </span>
            </ScreenRow>
          );
        })}
      </ScreenList>
    </Section>
  );
};
