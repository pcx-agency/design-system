"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Collapsible,
  CollapsibleContent,
} from "@pcx.agency/design-system/components/collapsible";
import { Input } from "@pcx.agency/design-system/components/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@pcx.agency/design-system/components/input-group";
import { Label } from "@pcx.agency/design-system/components/label";
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";

import { CollapsibleTriggerButton } from "./collapsible-trigger-button";
import { projectStory } from "./project-story";
import { Readouts } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";

const { name: nameStory, address, contact } = projectStory;

// The description of the name, a full sentence that says where the name shows.
const nameDescription = "The name your team sees in the list of projects.";

// The full address of the website, from the part a person types.
const addressWhole = function addressWhole(value: string) {
  return `${address.before}${value}${address.after}`;
};

// The columns of a setting: its label and description, and the field. On a tablet they stack.
const columns =
  "grid grid-cols-[minmax(0,1fr)_minmax(0,24rem)] items-center gap-x-8 py-6 max-tablet:grid-cols-1 max-tablet:gap-y-3";

type SettingProps = {
  id: string;
  label: string;
  description: string;
  children: ReactNode;
};

// One setting of the form, on a line of its own.
const Setting = function Setting({
  id,
  label,
  description,
  children,
}: SettingProps) {
  return (
    <div className={columns}>
      <div>
        <Label for={id}>{label}</Label>
        <p id={`${id}-description`} className="mt-1 text-small text-muted-ink">
          {description}
        </p>
      </div>
      {children}
    </div>
  );
};

// The settings of a project, with a fold: the name stands in view, and the address and the
// email wait in a collapsible, because most people leave them as they are. The address is a
// group with the words around the part a person types, and the read-out shows it whole. The
// panel keeps room around its fields for their focus outline and takes it back outside, so the
// fields stand in line with the one above. Its words stay in the HTML, so a search finds a field
// while it is closed. The read-out holds what was saved, so a screen reader doesn't say every
// letter as it is typed.
export const CollapsibleInUse = function CollapsibleInUse() {
  const [name, setName] = useState<string>(nameStory.value);
  const [website, setWebsite] = useState<string>(address.value);

  const save = function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nameSaved = data.get("name");
    const websiteSaved = data.get("address");
    if (typeof nameSaved === "string" && nameSaved.trim() !== "") {
      setName(nameSaved.trim());
    }
    if (typeof websiteSaved === "string" && websiteSaved.trim() !== "") {
      setWebsite(websiteSaved.trim());
    }
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The settings of a project, with a part folded away. The collapsible holds the settings that most people leave as they are."
      head={
        <Readouts
          className="mt-7"
          items={[
            { label: nameStory.label, value: name },
            { label: address.label, value: addressWhole(website) },
          ]}
        />
      }>
      {/* The form is as tall as the block, so its action stands at the foot of the screen and no
          room is left under it. */}
      <form onSubmit={save} className="flex h-full flex-col">
        <ScreenHead
          title="Project settings"
          text="Your team sees each change as soon as you save it."
        />
        <div className="dash-top">
          <Setting
            id="collapsible-name"
            label={nameStory.label}
            description={nameDescription}>
            <Input
              id="collapsible-name"
              name="name"
              autoComplete="off"
              aria-describedby="collapsible-name-description"
              defaultValue={name}
            />
          </Setting>
        </div>
        <Collapsible className="dash-top">
          <div className="py-4">
            <CollapsibleTriggerButton
              variant="ghost"
              size="small"
              className="-ml-3.25">
              More settings
            </CollapsibleTriggerButton>
          </div>
          <CollapsibleContent className="-mx-2">
            <div className="px-2">
              <div className="dash-between dash-top">
                <Setting
                  id="collapsible-address"
                  label={address.label}
                  description={address.description}>
                  <InputGroup>
                    <InputGroupAddon>
                      <InputGroupText>{address.before}</InputGroupText>
                    </InputGroupAddon>
                    <InputGroupInput
                      id="collapsible-address"
                      name="address"
                      inputMode="url"
                      autoComplete="off"
                      aria-describedby="collapsible-address-description"
                      defaultValue={website}
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupText>{address.after}</InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                </Setting>
                <Setting
                  id="collapsible-contact"
                  label={contact.label}
                  description={contact.description}>
                  <Input
                    id="collapsible-contact"
                    name="contact"
                    type="email"
                    autoComplete="off"
                    aria-describedby="collapsible-contact-description"
                    defaultValue={contact.value}
                  />
                </Setting>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
        <div className="flex grow items-end justify-end dash-top pt-8">
          <Button type="submit">{projectStory.send}</Button>
        </div>
      </form>
    </Section>
  );
};
