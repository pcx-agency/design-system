"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { Input } from "@pcx-agency/design-system/components/input";
import { Label } from "@pcx-agency/design-system/components/label";
import { MultiLineInput } from "@pcx-agency/design-system/components/multi-line-input";
import { useId, useState } from "react";
import type { FormEvent } from "react";

import { projectStory } from "./project-story";
import { Section } from "./section";

const { name, brief } = projectStory;

// A short form that asks for the name of the project and for its brief. Each field has a
// label that names it with for, and the button sends the form.
export const MultiLineInputInUse = function MultiLineInputInUse() {
  const identity = useId();
  const [saved, setSaved] = useState("");

  const save = function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved("Saved.");
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="An input and a multi-line input in one form. The multi-line input starts at its least height, and grows with the brief.">
      <form onSubmit={save} className="grid max-w-md gap-6">
        <div className="grid gap-2">
          <Label for={`${identity}-name`}>{name.label}</Label>
          <Input
            id={`${identity}-name`}
            name="name"
            required
            defaultValue={name.value}
          />
        </div>
        <div className="grid gap-2">
          <Label for={`${identity}-brief`}>{brief.label}</Label>
          <MultiLineInput
            id={`${identity}-brief`}
            name="brief"
            required
            placeholder={brief.placeholder}
          />
        </div>
        <div className="flex items-center gap-5">
          <Button type="submit">{projectStory.send}</Button>
          <p className="text-small text-muted-ink" aria-live="polite">
            {saved}
          </p>
        </div>
      </form>
    </Section>
  );
};
