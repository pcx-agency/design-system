"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@pcx-agency/design-system/components/select";
import { useState } from "react";

import { inWords } from "./opening-facts";
import { projectStory, storyCounts } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";
import { TypeChoices } from "./select-choices";
import { typeProjects, typeItems } from "./select-data";

const { type } = projectStory;

// The projects of a team in the sample tool, each with the select of its type at the end of
// its row, as the reference page puts an action there. Every select is as wide as the others,
// so the triggers stand in one column down the list. The last change is read out beside it.
export const SelectInUse = function SelectInUse() {
  const [change, setChange] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The projects of a team, each with its type. The select at the end of a row is named for its project, so a screen reader says which one it sets."
      head={
        <Readout label="Last change" className="mt-7">
          {change}
        </Readout>
      }>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setChange("Changes saved");
        }}>
        <ScreenHead
          title="Projects"
          text={`The ${inWords(typeProjects.length).toLowerCase()} projects due first, of the ${storyCounts.projects.words} your team runs, each with its type.`}>
          <Button type="submit" size="small">
            {projectStory.change.save}
          </Button>
        </ScreenHead>
        <ScreenList>
          {typeProjects.map((project) => (
            <ScreenRow key={project.name} gap={8} isWideEnd>
              <div className="grid min-w-0 gap-1">
                <p className="text-body text-ink">{project.name}</p>
                <p className="text-small text-pretty text-muted-ink">
                  {project.detail}
                </p>
              </div>
              <div className="w-56 shrink-0 max-narrow:w-full">
                <Select
                  name={`type-${project.type}`}
                  items={typeItems}
                  defaultValue={project.type}
                  onValueChange={(value) =>
                    setChange(
                      `${project.name}: ${typeItems.find((item) => item.value === value)?.label ?? type.placeholder}`,
                    )
                  }>
                  <SelectTrigger
                    aria-label={`${type.label} of ${project.name}`}>
                    <SelectValue placeholder={type.placeholder} />
                  </SelectTrigger>
                  <SelectContent>
                    <TypeChoices />
                  </SelectContent>
                </Select>
              </div>
            </ScreenRow>
          ))}
        </ScreenList>
      </form>
    </Section>
  );
};
