"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Input } from "@pcx.agency/design-system/components/input";
import { Label } from "@pcx.agency/design-system/components/label";
import { toast } from "@pcx.agency/design-system/components/toast";
import { useId, useState } from "react";
import type { FormEvent } from "react";

import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { ScreenHead, ScreenList, ScreenFoot } from "./screen";
import { Section } from "./section";
import {
  settingsHeld,
  settingsSaved,
  settingsWords as words,
  waitForWork,
} from "./toast-data";
import { ToastScreen } from "./toast-held";

// The settings screen of the project in the sample tool. "Save settings" sends one toast that
// waits with the spinner while the tool saves, then turns into a success that names the
// address it saved, or into an error when the team is larger than three. The button waits
// while the tool saves and keeps the focus, so a second press sends nothing. The address saved
// last is read out beside the screen.
export const ToastInUse = function ToastInUse() {
  const identity = useId();
  const toasterId = `${identity}-toasts`;
  const [isSaving, setIsSaving] = useState(false);
  const [isHeld, setIsHeld] = useState(true);
  const [saved, setSaved] = useState<string>(projectStory.contact.value);

  const save = function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving) {
      return;
    }
    const form = new FormData(event.currentTarget);
    const address = String(form.get("contact"));
    const isTooLarge = Number(form.get("team")) > words.most;
    setIsSaving(true);
    setIsHeld(false);
    const work = new Promise<string>((resolve, reject) => {
      setTimeout(() => {
        if (isTooLarge) {
          reject(new Error(words.error.title));
          return;
        }
        resolve(address);
      }, waitForWork);
    });
    toast
      .promise(work, {
        toasterId,
        loading: words.loading.title,
        description: words.loading.description,
        success: settingsSaved,
        error: {
          message: words.error.title,
          description: words.error.description,
        },
      })
      .unwrap()
      .then(() => setSaved(address))
      // The error toast says what failed, so the failure needs nothing more here.
      .catch(() => undefined)
      .finally(() => setIsSaving(false));
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The settings screen of a project. One toast waits while the tool saves, then says what was saved, or what stopped it."
      head={
        <Readout label={words.readout} className="mt-7">
          {saved}
        </Readout>
      }>
      <ToastScreen
        id={toasterId}
        label="Toasts of the settings"
        room="h-36 max-phone:h-48"
        held={settingsHeld}
        isHeld={isHeld}>
        <form className="grid" onSubmit={save}>
          <ScreenHead title={words.title} text={words.line} />
          <ScreenList>
            {words.fields.map((field) => {
              const id = `${identity}-${field.key}`;
              return (
                // Every row keeps its room under it, the last one too: the line of the room
                // of the toasts stands right under the list.
                <li
                  key={field.key}
                  className="grid grid-cols-[minmax(0,1fr)_minmax(0,22rem)] items-center gap-x-8 gap-y-3 py-5 max-narrow:grid-cols-1">
                  <div className="grid gap-1">
                    <Label for={id}>{field.label}</Label>
                    <p
                      id={`${id}-description`}
                      className="text-small text-muted-ink">
                      {field.description}
                    </p>
                  </div>
                  <Input
                    id={id}
                    name={field.key}
                    type={field.type}
                    required
                    defaultValue={field.value}
                    aria-describedby={`${id}-description`}
                  />
                </li>
              );
            })}
          </ScreenList>
          <ScreenFoot className="pb-6">
            <Button type="submit" isWaiting={isSaving}>
              {words.save}
            </Button>
          </ScreenFoot>
        </form>
      </ToastScreen>
    </Section>
  );
};
