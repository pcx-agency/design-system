"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { Input } from "@pcx-agency/design-system/components/input";
import { Label } from "@pcx-agency/design-system/components/label";
import { useId, useState } from "react";
import type { FormEvent } from "react";

import { projectStory } from "./project-story";
import { Section } from "./section";

const { name, contact } = projectStory;

// A short form of two inputs and a button, all from the story. Each input has a label that
// names it with for, and the button sends the form. The form does not leave the page: it says
// what it received.
export const InputInUse = function InputInUse() {
  const identity = useId();
  const [saved, setSaved] = useState("");

  const save = function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSaved(`Saved: ${String(data.get("name"))}.`);
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="Two inputs and a button, in a form. Each label names its input, and the button sends the form.">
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
          <Label for={`${identity}-contact`}>{contact.label}</Label>
          <Input
            id={`${identity}-contact`}
            name="contact"
            type="email"
            placeholder={contact.placeholder}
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
