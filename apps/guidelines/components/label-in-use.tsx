"use client";

import { Input } from "@pcx.agency/design-system/components/input";
import { Label } from "@pcx.agency/design-system/components/label";
import { useState } from "react";

import { inUseForLabel } from "./label-data";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead } from "./screen";
import { Section } from "./section";

const { name, address, contact, team } = projectStory;

// The four details of the project, each an input named by its label.
const details = [
  { key: "name", type: "text", label: name.label, value: name.value },
  {
    key: "address",
    type: "url",
    label: address.label,
    value: `${address.before}${address.value}${address.after}`,
  },
  { key: "contact", type: "email", label: contact.label, value: contact.value },
  { key: "team", type: "number", label: team.label, value: String(team.value) },
] as const;

// A short form of the project in the sample tool: four inputs in two columns, each under its
// label. A press on a label puts the focus in its input, and the label of the input that has
// the focus is read out beside the form. Below the narrow width the inputs stand in one column.
export const InUseForLabel = function InUseForLabel() {
  const [focused, setFocused] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="A short form of a project. A press on a label puts the focus in its field, and the field that has the focus is read out."
      head={
        <Readout label={inUseForLabel.readout} className="mt-7">
          {focused}
        </Readout>
      }>
      <ScreenHead title={inUseForLabel.title} text={inUseForLabel.text} />
      <form
        className="grid grid-cols-2 gap-x-8 gap-y-6 dash-top pt-6 max-narrow:grid-cols-1"
        onSubmit={(event) => event.preventDefault()}>
        {details.map((detail) => {
          const id = `label-in-use-${detail.key}`;
          return (
            <div key={detail.key} className="grid gap-2">
              <Label for={id}>{detail.label}</Label>
              <Input
                id={id}
                name={detail.key}
                type={detail.type}
                defaultValue={detail.value}
                onFocus={() => setFocused(detail.label)}
                onBlur={() => setFocused(inUseForLabel.none)}
              />
            </div>
          );
        })}
      </form>
    </Section>
  );
};
