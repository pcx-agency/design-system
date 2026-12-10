"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { Check } from "@pcx-agency/design-system/components/check";
import { Label } from "@pcx-agency/design-system/components/label";
import {
  PopUp,
  PopUpClose,
  PopUpContent,
  PopUpDescription,
  PopUpHeader,
  PopUpTitle,
  PopUpTrigger,
} from "@pcx-agency/design-system/components/pop-up";
import { useId, useState } from "react";

import { inWords } from "./opening-facts";
import { projectsToFilter, projectStates } from "./pop-up-data";
import type { ProjectState } from "./pop-up-data";
import { Readout } from "./readout";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

// The words over the list, with the counts in words.
const summary = function summary(shown: number, chosen: number): string {
  const all = inWords(projectsToFilter.length).toLowerCase();
  if (chosen === projectStates.length) {
    return `All ${all} projects of your team, in every state.`;
  }
  return `${inWords(shown)} of ${all} projects, in the states you chose.`;
};

// The states a list shows, for the read-out: every state, or the ones chosen, in their order.
const statesShown = function statesShown(chosen: readonly ProjectState[]) {
  return chosen.length === projectStates.length
    ? "Every state"
    : chosen.join(", ");
};

// The projects of a team, with a pop-up that filters them. The panel holds a check box for
// each state and two actions: the second one first in the ghost look, which shows every
// project again, and the main one last, which applies the choice and closes the panel. The
// list and the words over it change at once, and the states the list shows are read out
// beside the screen, so its words over the list are not read out again.
export const PopUpInUse = function PopUpInUse() {
  const [applied, setApplied] = useState<ProjectState[]>([...projectStates]);
  const [draft, setDraft] = useState<ProjectState[]>(applied);
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();
  const shown = projectsToFilter.filter((project) =>
    applied.includes(project.state),
  );
  const apply = function apply(next: ProjectState[]) {
    setApplied(next);
    setIsOpen(false);
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The projects of a team, with a pop-up that filters them. The panel holds a short choice and its actions, and the list stays in sight behind it."
      head={
        <Readout label="States shown" className="mt-7">
          {statesShown(applied)}
        </Readout>
      }>
      <ScreenHead title="Projects" text={summary(shown.length, applied.length)}>
        <PopUp
          open={isOpen}
          onOpenChange={(next) => {
            if (next) {
              setDraft(applied);
            }
            setIsOpen(next);
          }}>
          <PopUpTrigger
            render={<Button variant="outline" color="ink" size="small" />}>
            Filter
          </PopUpTrigger>
          <PopUpContent align="end">
            <PopUpHeader>
              <PopUpTitle id={titleId}>Filter projects</PopUpTitle>
              <PopUpDescription>
                Show only the projects in the states you choose, and hide the
                rest for now.
              </PopUpDescription>
            </PopUpHeader>
            <div
              role="group"
              aria-labelledby={titleId}
              className="flex flex-col gap-3 pt-1">
              {projectStates.map((state) => (
                <div key={state} className="flex items-center gap-3">
                  <Check
                    id={`${titleId}-${state}`}
                    checked={draft.includes(state)}
                    onCheckedChange={(isOn) =>
                      setDraft((current) =>
                        isOn
                          ? projectStates.filter(
                              (entry) =>
                                entry === state || current.includes(entry),
                            )
                          : current.filter((entry) => entry !== state),
                      )
                    }
                  />
                  <Label for={`${titleId}-${state}`}>{state}</Label>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-3">
              <PopUpClose
                render={<Button variant="ghost" color="ink" size="small" />}
                onClick={() => apply([...projectStates])}>
                Show all
              </PopUpClose>
              <Button
                size="small"
                disabled={draft.length === 0}
                onClick={() => apply(draft)}>
                Apply
              </Button>
            </div>
          </PopUpContent>
        </PopUp>
      </ScreenHead>
      <ScreenList isLive>
        {shown.map((project) => (
          <ScreenRow key={project.name}>
            <span className="grid gap-1">
              <span className="text-body text-ink">{project.name}</span>
              <span className="text-small text-muted-ink">{project.lead}</span>
            </span>
            <span className="label">{project.state}</span>
          </ScreenRow>
        ))}
      </ScreenList>
    </Section>
  );
};
