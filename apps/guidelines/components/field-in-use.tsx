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
      <div className="grid grid-cols-[minmax(0,26rem)_minmax(0,1fr)] gap-x-14 gap-y-12 max-tablet:grid-cols-1">
        <Form className="gap-8" onFormSubmit={() => setSent(true)}>
          <Field label={name.label} hint={name.hint}>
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
          <Field label={brief.label} hint={brief.hint}>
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
          <div className="flex flex-wrap items-center gap-5">
            <Button type="submit">{send}</Button>
            <p className="text-small text-muted-ink" aria-live="polite">
              {sent ? "Saved on this page only." : ""}
            </p>
          </div>
        </Form>
        <div className="min-w-0">
          <p className="label">What would be sent</p>
          <dl className="mt-4 dash-between">
            {toSend.map((entry) => (
              <div
                key={entry.term}
                className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline gap-4 py-3 first:pt-0 last:pb-0">
                <dt className="text-code text-muted-ink">{entry.term}</dt>
                <dd className="truncate text-heading text-ink">
                  {entry.detail || "Empty"}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
};
