"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { Input } from "@pcx-agency/design-system/components/input";
import { Label } from "@pcx-agency/design-system/components/label";
import {
  Select,
  SelectContent,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@pcx-agency/design-system/components/select";
import { useState } from "react";

import { projectStory } from "./project-story";
import { Readouts } from "./readout";
import { Section } from "./section";
import { TypeChoices } from "./select-choices";
import { typeItems } from "./select-data";

const { name: nameStory, type } = projectStory;

// A short form of two fields: an input named by a `Label`, and a select named by a
// `SelectLabel`. What the form holds is read out beside it.
export const SelectInUse = function SelectInUse() {
  const [name, setName] = useState("");
  const [value, setValue] = useState<string | null>(null);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The select named by its select label, which sits inside the select. A press on the label moves the focus to the trigger and opens nothing."
      head={
        <Readouts
          className="mt-7"
          items={[
            { label: nameStory.label, value: name || "None yet" },
            {
              label: type.label,
              value:
                typeItems.find((item) => item.value === value)?.label ??
                "None yet",
            },
          ]}
        />
      }>
      <form
        className="grid max-w-md gap-6"
        onSubmit={(event) => event.preventDefault()}>
        <div className="grid gap-2">
          <Label for="in-use-name">{nameStory.label}</Label>
          <Input
            id="in-use-name"
            name="name"
            autoComplete="off"
            placeholder={nameStory.placeholder}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Select
            name="type"
            items={typeItems}
            value={value}
            onValueChange={setValue}>
            <SelectLabel>{type.label}</SelectLabel>
            <SelectTrigger>
              <SelectValue placeholder={type.placeholder} />
            </SelectTrigger>
            <SelectContent>
              <TypeChoices />
            </SelectContent>
          </Select>
        </div>
        <div className="flex">
          <Button type="submit">{projectStory.send}</Button>
        </div>
      </form>
    </Section>
  );
};
