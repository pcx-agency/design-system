"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Field } from "@pcx.agency/design-system/components/field";
import { Input } from "@pcx.agency/design-system/components/input";
import {
  PopUp,
  PopUpClose,
  PopUpContent,
  PopUpDescription,
  PopUpHeader,
  PopUpTitle,
  PopUpTrigger,
} from "@pcx.agency/design-system/components/pop-up";
import { useState } from "react";

import { projectValues } from "./pop-up-data";
import type { ProjectValue } from "./pop-up-data";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Facts, ScreenHead } from "./screen";
import { Section } from "./section";

type PropsForValueEdited = {
  value: ProjectValue;
  current: string;
  onSave: (next: string) => void;
};

// A value with the pop-up that edits it. The panel holds one field and two actions, the
// second action first in the ghost look and the main one last. The focus moves to the field
// when the panel opens, Enter saves, and Escape closes it with the value as it was.
const ValueEdited = function ValueEdited({
  value,
  current,
  onSave,
}: PropsForValueEdited) {
  const [draft, setDraft] = useState(current);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <PopUp
      open={isOpen}
      onOpenChange={(next) => {
        if (next) {
          setDraft(current);
        }
        setIsOpen(next);
      }}>
      {/* The room inside the ghost button is taken back outside it, so its word ends on the
          edge of the list, and it adds no height to its line, so every line of the list is as
          tall as the others. */}
      <PopUpTrigger
        render={
          <Button
            variant="ghost"
            color="ink"
            size="small"
            className="-my-1 -mr-3"
            aria-label={`Edit the ${value.label.toLowerCase()}`}
          />
        }>
        Edit
      </PopUpTrigger>
      <PopUpContent align="end">
        <PopUpHeader>
          <PopUpTitle>{value.title}</PopUpTitle>
          <PopUpDescription>{value.description}</PopUpDescription>
        </PopUpHeader>
        <form
          className="grid gap-6"
          onSubmit={(event) => {
            event.preventDefault();
            onSave(draft.trim() === "" ? current : draft.trim());
            setIsOpen(false);
          }}>
          <Field label={value.label}>
            <Input
              name={value.key}
              type={value.type}
              autoComplete="off"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
          </Field>
          <div className="flex justify-end gap-2">
            <PopUpClose
              render={<Button variant="ghost" color="ink" size="small" />}>
              {projectStory.change.cancel}
            </PopUpClose>
            <Button type="submit" size="small">
              {projectStory.change.save}
            </Button>
          </div>
        </form>
      </PopUpContent>
    </PopUp>
  );
};

// The details of a project in the sample tool. Each value opens a pop-up that edits that one
// value in place, so the page stays where it is, and every value ends on one line with its
// button after it. The value saved last is read out.
export const PopUpForm = function PopUpForm() {
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(projectValues.map((value) => [value.key, value.value])),
  );
  const [last, setLast] = useState<string>(readoutWords.none);

  return (
    <Section
      id="form"
      title="Form"
      text="A panel can hold a small form that edits one value. The focus lands on the field, and Enter saves. Escape closes the panel and gives the focus back to its trigger."
      head={
        <Readout label="Last saved" className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead
        title="Details"
        text={`What your team sees about ${projectStory.name.value}, and who leads it.`}>
        <span className="label">Edited today</span>
      </ScreenHead>
      <Facts
        hasLineAbove
        items={projectValues.map((value) => ({
          term: value.label,
          value: (
            <span className="inline-flex max-w-full items-center gap-4">
              <span className="min-w-0 truncate">{values[value.key]}</span>
              <ValueEdited
                value={value}
                current={values[value.key] ?? value.value}
                onSave={(next) => {
                  setValues((current) => ({ ...current, [value.key]: next }));
                  setLast(next);
                }}
              />
            </span>
          ),
        }))}
      />
    </Section>
  );
};
