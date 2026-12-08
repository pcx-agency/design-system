"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Choice,
  Field,
  Fieldset,
  Form,
} from "@pcx-agency/design-system/components/field";
import { Input } from "@pcx-agency/design-system/components/input";
import { MultiLineInput } from "@pcx-agency/design-system/components/multi-line-input";
import {
  RadioGroup,
  RadioGroupItem,
} from "@pcx-agency/design-system/components/radio-group";
import { useState } from "react";

import { SelectForType, typeChoices } from "./field-controls";
import { projectStory } from "./project-story";
import { readoutWords } from "./readout-words";
import { ScreenHead } from "./screen";
import { Section } from "./section";

const { name, type, brief, access, send } = projectStory;

// The label of a chosen value, or nothing.
const chosenName = function chosenName(
  list: readonly { value: string; label: string }[],
  value: string | null,
) {
  return list.find((entry) => entry.value === value)?.label ?? "";
};

// The project, as a person would start it. The browser's own checks run when it is sent and
// show under each field. What would be sent is read out beside the form.
export const InUseForField = function InUseForField() {
  const [title, setTitle] = useState("");
  const [kind, setKind] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [seen, setSeen] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const toSend = [
    { term: "name", detail: title },
    {
      term: "type",
      detail: chosenName(typeChoices, kind),
    },
    { term: "brief", detail: text },
    { term: "access", detail: chosenName(access.choices, seen) },
  ];

  return (
    <Section
      id="in-use"
      title="In use"
      text="Send it empty: the checks of the browser show under each field, and the focus moves to the first one that is wrong.">
      <ScreenHead
        title="New project"
        text="Start a project for a client. The team sees it as soon as it is saved."
      />
      <div className="grid grid-cols-2 gap-x-14 gap-y-12 dash-top pt-8 max-tablet:grid-cols-1">
        <Form className="gap-8" onFormSubmit={() => setSent(true)}>
          <Field label={name.label} description={name.description}>
            <Input
              name="name"
              required
              placeholder={name.placeholder}
              value={title}
              onValueChange={(next) => setTitle(next)}
            />
          </Field>
          <Field label={type.label}>
            <SelectForType
              name="type"
              required
              value={kind}
              onValueChange={(next) => setKind(next)}
            />
          </Field>
          <Field label={brief.label} description={brief.description}>
            <MultiLineInput
              name="brief"
              required
              placeholder={brief.placeholder}
              value={text}
              onChange={(event) => setText(event.currentTarget.value)}
            />
          </Field>
          <Fieldset
            legend={access.label}
            group={
              <RadioGroup
                name="access"
                required
                value={seen}
                onValueChange={(next) => setSeen(String(next))}
              />
            }>
            {access.choices.map((choice) => (
              <Choice key={choice.value} label={choice.label}>
                <RadioGroupItem value={choice.value} />
              </Choice>
            ))}
          </Fieldset>
          {/* The action stands further from the last field than the fields stand apart, so
              it reads as the end of the form. */}
          <div className="mt-4 flex flex-wrap items-center gap-5">
            <Button type="submit">{send}</Button>
            <p className="text-small text-muted-ink" aria-live="polite">
              {sent ? "Saved on this page, and sent nowhere else." : ""}
            </p>
          </div>
        </Form>
        <div className="min-w-0 border-l border-line pl-14 max-tablet:border-t max-tablet:border-l-0 max-tablet:pt-9 max-tablet:pl-0">
          <p className="label">What would be sent</p>
          <dl className="mt-4 dash-between">
            {toSend.map((entry) => (
              <div
                key={entry.term}
                className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline gap-4 py-3 first:pt-0 last:pb-0">
                <dt className="text-code text-muted-ink">{entry.term}</dt>
                {/* An answer not given yet is quiet, so the given ones stand out. */}
                <dd
                  className={`truncate text-heading ${entry.detail === "" ? "text-muted-ink" : "text-ink"}`}>
                  {entry.detail || readoutWords.nothing}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
};
