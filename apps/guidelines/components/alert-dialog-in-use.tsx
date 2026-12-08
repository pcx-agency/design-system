"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@pcx-agency/design-system/components/alert-dialog";
import { Button } from "@pcx-agency/design-system/components/button";
import { useRef, useState } from "react";
import type { RefObject } from "react";
import { flushSync } from "react-dom";

import { alertProjects, deleteWords, inUseWords } from "./alert-dialog-data";
import { inWords } from "./opening-facts";
import { Readout } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";

type PropsForProjectRow = {
  name: string;
  // The type of the project and the day it last changed, in one quiet line.
  detail: string;
  onDelete: (name: string) => void;
  // The element that takes the focus when no other project is left to take it.
  list: RefObject<HTMLDivElement | null>;
};

// One project, with a button that deletes it. The row leaves the list once the dialog has
// closed, so the exit of the dialog is seen. Its trigger goes with it, so when the choice is to
// delete, the focus goes to the button of the next project, or the one before it, or else to
// the list itself.
const ProjectRow = function ProjectRow({
  name,
  detail,
  onDelete,
  list,
}: PropsForProjectRow) {
  const [isChosen, setIsChosen] = useState(false);
  const row = useRef<HTMLLIElement>(null);

  const moveFocusOn = function moveFocusOn() {
    if (!isChosen) {
      return true;
    }
    const neighbor =
      row.current?.nextElementSibling ?? row.current?.previousElementSibling;
    return neighbor?.querySelector("button") ?? list.current;
  };

  return (
    <li ref={row} className="flex items-center justify-between gap-6 py-4">
      <div className="min-w-0">
        <p className="text-body font-semi-bold text-ink">{name}</p>
        <p className="text-small text-muted-ink">{detail}</p>
      </div>
      <AlertDialog
        onOpenChangeComplete={(isOpen) => {
          if (!isOpen && isChosen) {
            onDelete(name);
          }
        }}>
        <AlertDialogTrigger
          render={
            <Button size="small" variant="outline" color="digital-pink" />
          }
          aria-label={`${inUseWords.trigger} ${name}`}>
          {inUseWords.trigger}
        </AlertDialogTrigger>
        <AlertDialogContent finalFocus={moveFocusOn}>
          <AlertDialogHeader>
            <AlertDialogTitle>{`Delete ${name}?`}</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteWords.description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{inUseWords.cancel}</AlertDialogCancel>
            <AlertDialogAction
              color="digital-pink"
              onClick={() => setIsChosen(true)}>
              {inUseWords.action}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </li>
  );
};

// The projects of a workspace, as a screen: a head with the count, then a row for each project
// with a button that deletes it. The count left is read out.
export const AlertDialogInUse = function AlertDialogInUse() {
  const [projects, setProjects] = useState(alertProjects);
  const list = useRef<HTMLDivElement>(null);

  // The button that restores the list turns off once the list is whole, so the focus is put
  // on the first delete button once the list stands again.
  const restore = function restore() {
    flushSync(() => setProjects(alertProjects));
    list.current?.querySelector("button")?.focus();
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="Each project has its own button that deletes it, and each asks first, naming the project it is about. After a deletion the focus goes to the button of the next project, or to the list when none is left."
      head={
        <Readout label="Projects left" className="mt-7">
          {inWords(projects.length)}
        </Readout>
      }>
      <ScreenHead
        title={inUseWords.heading}
        text={`The workspace holds ${projects.length === 0 ? "no" : inWords(projects.length).toLowerCase()} ${projects.length === 1 ? "project" : "projects"}${inUseWords.line}`}
        isLive>
        <Button
          variant="outline"
          color="ink"
          disabled={projects.length === alertProjects.length}
          onClick={restore}>
          {inUseWords.restore}
        </Button>
      </ScreenHead>
      <div ref={list} tabIndex={-1} className="outline-none">
        {projects.length === 0 ? (
          <p className="dash-top py-6 text-body text-pretty text-muted-ink">
            {inUseWords.empty}
          </p>
        ) : (
          <ul className="dash-between dash-top">
            {projects.map((project) => (
              <ProjectRow
                key={project.name}
                name={project.name}
                detail={project.detail}
                list={list}
                onDelete={(deleted) =>
                  setProjects((current) =>
                    current.filter((item) => item.name !== deleted),
                  )
                }
              />
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
};
