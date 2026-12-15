"use client";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@pcx.agency/design-system/components/alert";
import { Button } from "@pcx.agency/design-system/components/button";
import { Field } from "@pcx.agency/design-system/components/field";
import { Input } from "@pcx.agency/design-system/components/input";
import { useRef, useState } from "react";
import type { FormEvent } from "react";

import { alertForm } from "./alert-data";
import { ScreenHead, ScreenList } from "./screen";
import { Section } from "./section";

// The settings of the contact form, as a screen of the sample tool: the alert stands above the
// field it speaks about, and it is the only box of the screen. Until an address is saved the
// alert is an error; a saved address turns it into a success, which a screen reader hears
// because the alert stays in the page and its words change. An empty field keeps the error and
// adds the message of the field, and the focus goes back to it.
export const AlertForm = function AlertForm() {
  const [address, setAddress] = useState("");
  const [saved, setSaved] = useState("");
  const [isTried, setIsTried] = useState(false);
  const field = useRef<HTMLInputElement>(null);

  const save = function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = address.trim();
    setIsTried(true);
    setSaved(value);
    if (value === "") {
      field.current?.focus();
    }
  };

  const isSaved = saved !== "";
  const isMissing = isTried && !isSaved;
  const words = isSaved ? alertForm.saved : alertForm.missing;

  return (
    <Section
      id="with-a-form"
      title="With a form"
      text="An alert stands above the thing it speaks about, at the full width of the block. Type an address and save it, and the error gives way to a success.">
      <form className="grid" noValidate onSubmit={save}>
        <ScreenHead title={alertForm.title} text={alertForm.text}>
          <Button type="submit" size="small">
            {alertForm.save}
          </Button>
        </ScreenHead>
        <Alert status={isSaved ? "success" : "error"} className="mb-6">
          <AlertTitle level={4}>{words.title}</AlertTitle>
          <AlertDescription>{words.text}</AlertDescription>
        </Alert>
        <ScreenList>
          <li className="pt-6">
            <Field
              label={alertForm.label}
              status={isMissing ? "error" : undefined}
              message={isMissing ? alertForm.message : undefined}
              className="max-w-120">
              <Input
                ref={field}
                type="email"
                autoComplete="off"
                placeholder={alertForm.placeholder}
                value={address}
                onChange={(event) => setAddress(event.target.value)}
              />
            </Field>
          </li>
        </ScreenList>
      </form>
    </Section>
  );
};
