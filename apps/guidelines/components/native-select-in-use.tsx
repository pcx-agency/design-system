"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { Input } from "@pcx-agency/design-system/components/input";
import { Label } from "@pcx-agency/design-system/components/label";
import { NativeSelect } from "@pcx-agency/design-system/components/native-select";
import { useState } from "react";

import { NativeTypeChoices } from "./native-select-choices";
import { typeItems } from "./native-select-data";
import { projectStory } from "./project-story";
import { Readouts } from "./readout";
import { Section } from "./section";

const { name: nameStory, type } = projectStory;

// A short form of two fields, each named by a `Label`. The select is a real form control, so a
// press on its label focuses it, and the form works with no script. What the form holds is
// read out beside it.
export const NativeSelectInUse = function NativeSelectInUse() {
  const [name, setName] = useState("");
  const [value, setValue] = useState("");

  return (
    <Section
      id="in-use"
      title="In use"
      text="Each field is named by a label whose for is the ID of its control, as an input is."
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
          <Label for="native-in-use-name">{nameStory.label}</Label>
          <Input
            id="native-in-use-name"
            name="name"
            autoComplete="off"
            placeholder={nameStory.placeholder}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label for="native-in-use-type">{type.label}</Label>
          <NativeSelect
            id="native-in-use-type"
            name="type"
            value={value}
            onChange={(event) => setValue(event.target.value)}>
            <NativeTypeChoices />
          </NativeSelect>
        </div>
        <div className="flex">
          <Button type="submit">{projectStory.send}</Button>
        </div>
      </form>
    </Section>
  );
};
