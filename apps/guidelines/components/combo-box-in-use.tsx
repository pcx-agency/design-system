"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  ComboBox,
  ComboBoxInput,
} from "@pcx-agency/design-system/components/combo-box";
import { Field } from "@pcx-agency/design-system/components/field";
import { useState } from "react";

import { ProjectPanel } from "./combo-box-choices";
import {
  projectItem,
  projectItems,
  projectWords,
  studioTasks,
} from "./combo-box-data";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

// The tasks of the team in the sample tool, each with the combo box of its project at the end
// of its row. Every field is as wide as the others, so they stand in one column down the list.
// Its label is kept for a screen reader, and names the task, so a person hears which task moves.
// The last move is read out beside the list.
export const ComboBoxInUse = function ComboBoxInUse() {
  const [move, setMove] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The tasks of a team, each in its project. Type a few letters of another project to move a task there."
      head={
        <Readout label="Last move" className="mt-7">
          {move}
        </Readout>
      }>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setMove("Changes saved");
        }}>
        <ScreenHead
          title="Tasks"
          text="Four tasks of your team, with the one due first at the top.">
          <Button type="submit" size="small">
            {projectStory.change.save}
          </Button>
        </ScreenHead>
        <ScreenList>
          {studioTasks.map((task, index) => (
            <ScreenRow key={task.name} gap={8} isWideEnd>
              <div className="grid min-w-0 gap-1">
                <p className="text-body text-ink">{task.name}</p>
                <p className="text-small text-pretty text-muted-ink">
                  {task.detail}
                </p>
              </div>
              <div className="w-64 shrink-0 max-narrow:w-full">
                <Field
                  label={`${projectWords.label} of the task: ${task.name}`}
                  hasHiddenLabel>
                  <ComboBox
                    name={`task-${index}`}
                    items={projectItems}
                    defaultValue={projectItem(task.project)}
                    onValueChange={(value) =>
                      setMove(
                        value === null
                          ? `${task.name}: ${projectWords.placeholder}`
                          : `${task.name}: ${value.label}`,
                      )
                    }>
                    <ComboBoxInput placeholder={projectWords.placeholder} />
                    <ProjectPanel />
                  </ComboBox>
                </Field>
              </div>
            </ScreenRow>
          ))}
        </ScreenList>
      </form>
    </Section>
  );
};
