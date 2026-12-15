"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Input } from "@pcx.agency/design-system/components/input";
import { Label } from "@pcx.agency/design-system/components/label";
import { useId, useState } from "react";
import type { FormEvent } from "react";

import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList } from "./screen";
import { Section } from "./section";

const { name, address, contact, team, change } = projectStory;

// The four details of the project, each with the type that matches what is typed, so a phone
// shows the keyboard to match.
const details = [
  {
    key: "name",
    type: "text",
    label: name.label,
    description: name.description,
    value: name.value,
  },
  {
    key: "address",
    type: "url",
    label: address.label,
    description: address.description,
    value: `${address.before}${address.value}${address.after}`,
  },
  {
    key: "contact",
    type: "email",
    label: contact.label,
    description: contact.description,
    value: contact.value,
  },
  {
    key: "team",
    type: "number",
    label: team.label,
    description: team.description,
    value: String(team.value),
  },
] as const;

// The details screen of the project in the sample tool. Each row names its input on the left,
// with its description under the label, and the input stands on the right, so the four inputs
// keep one width and one edge down the list. Below the narrow width the input moves under its
// words. The form does not leave the page: the name it saved is read out beside it.
export const InputInUse = function InputInUse() {
  const identity = useId();
  const [saved, setSaved] = useState<string>(readoutWords.notYet);

  const save = function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSaved(`${String(data.get("name"))}, just now`);
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The details screen of a project. Each input has a label and a description beside it, and a type that matches what is typed."
      head={
        <Readout label="Last saved" className="mt-7">
          {saved}
        </Readout>
      }>
      <form className="grid" onSubmit={save}>
        <ScreenHead
          title="Project details"
          text="What your team and the client see about the project, kept in one place.">
          <Button type="submit" size="small">
            {change.save}
          </Button>
        </ScreenHead>
        <ScreenList>
          {details.map((detail) => {
            const id = `${identity}-${detail.key}`;
            return (
              <li
                key={detail.key}
                className="grid grid-cols-[minmax(0,1fr)_minmax(0,22rem)] items-center gap-x-8 gap-y-3 py-5 last:pb-0 max-narrow:grid-cols-1">
                <div className="grid gap-1">
                  <Label for={id}>{detail.label}</Label>
                  <p
                    id={`${id}-description`}
                    className="text-small text-muted-ink">
                    {detail.description}
                  </p>
                </div>
                <Input
                  id={id}
                  name={detail.key}
                  type={detail.type}
                  required
                  defaultValue={detail.value}
                  aria-describedby={`${id}-description`}
                />
              </li>
            );
          })}
        </ScreenList>
      </form>
    </Section>
  );
};
