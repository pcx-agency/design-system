"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { useId, useState } from "react";

import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";
import { archiveWords as words } from "./toast-data";
import { toastTo, ToastScreen } from "./toast-held";

// The projects of the studio, each with "Archive" at its end. An archive takes the project out
// of the list and sends a toast with "Undo", which stays until a person acts or closes it.
// "Undo" brings the project back to its place and sends a second toast that says so. The
// action taken last is read out beside the example.
export const ToastAction = function ToastAction() {
  const id = useId();
  const [archived, setArchived] = useState<readonly string[]>([]);
  const [chosen, setChosen] = useState<string>(readoutWords.none);

  const archive = function archive(name: string) {
    setArchived((current) => [...current, name]);
    setChosen(`${words.archive} ${name}`);
    toastTo(id, {
      ...words.toast(name),
      action: {
        label: words.undo,
        onClick: () => {
          setArchived((current) => current.filter((each) => each !== name));
          setChosen(`${words.undo} for ${name}`);
          toastTo(id, words.restored(name));
        },
      },
    });
  };

  const shown = words.projects.filter(
    (project) => !archived.includes(project.name),
  );

  return (
    <Section
      id="with-an-action"
      title="With an action"
      text="One action at most, a small button in the outline look under the words. It is for a step back, never for the main work."
      head={
        <Readout label={words.readout} className="mt-7">
          {chosen}
        </Readout>
      }>
      <ul>
        <Row
          width="full"
          name={words.name}
          description={words.description}
          code={words.code}>
          <ToastScreen
            id={id}
            label="Toasts of the projects"
            room="h-48 max-phone:h-60"
            hint={words.hint}>
            <ScreenHead title={words.title} text={words.line} />
            <ScreenList>
              {shown.map((project) => (
                <ScreenRow key={project.name}>
                  <div className="min-w-0">
                    <p className="text-body font-semi-bold text-ink">
                      {project.name}
                    </p>
                    <p className="mt-0.5 text-small text-muted-ink">
                      Due {project.due}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    color="ink"
                    size="small"
                    onClick={() => archive(project.name)}>
                    {words.archive}
                  </Button>
                </ScreenRow>
              ))}
            </ScreenList>
          </ToastScreen>
        </Row>
      </ul>
    </Section>
  );
};
