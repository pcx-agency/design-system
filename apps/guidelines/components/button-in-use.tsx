"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@pcx-agency/design-system/components/alert-dialog";
import { Button } from "@pcx-agency/design-system/components/button";
import { Input } from "@pcx-agency/design-system/components/input";
import { Label } from "@pcx-agency/design-system/components/label";
import { useState } from "react";

import { deleteWords, inUseWords } from "./alert-dialog-data";
import { inUseForButton } from "./button-data";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

const { name, change } = projectStory;

// The settings screen of the project in the sample tool, with the three kinds of action a
// screen holds. The main action saves the name, and the ghost action beside it puts back the
// name last saved. The button that deletes the project stands in its own row in Digital Pink,
// and it asks first. What was done last is read out beside the screen.
export const ButtonInUse = function ButtonInUse() {
  const [saved, setSaved] = useState<string>(name.value);
  const [value, setValue] = useState<string>(name.value);
  const [last, setLast] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="The settings of a project. One main action saves, a ghost action beside it undoes, and the button that deletes asks first."
      head={
        <Readout label={inUseForButton.readout} className="mt-7">
          {last}
        </Readout>
      }>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(value);
          setLast(inUseForButton.saved);
        }}>
        <ScreenHead title={saved} text={inUseForButton.text}>
          <div className="flex items-center gap-x-2">
            {/* The padding of the ghost button hangs out at its start, so its word lines up
                with the name of the screen where the actions move under it on a phone. */}
            <Button
              type="button"
              variant="ghost"
              color="ink"
              size="small"
              className="-ml-3"
              onClick={() => {
                setValue(saved);
                setLast(inUseForButton.undone);
              }}>
              {change.cancel}
            </Button>
            <Button type="submit" size="small">
              {change.save}
            </Button>
          </div>
        </ScreenHead>
        <ScreenList>
          <ScreenRow gap={8} isWideEnd>
            <div className="grid min-w-0 gap-1">
              <Label
                for="button-project-name"
                className="text-body font-medium">
                {name.label}
              </Label>
              <p
                id="button-project-name-description"
                className="text-small text-pretty text-muted-ink">
                {name.description}
              </p>
            </div>
            <Input
              id="button-project-name"
              name="name"
              required
              value={value}
              onValueChange={(next) => setValue(next)}
              aria-describedby="button-project-name-description"
              className="w-72 shrink-0 max-narrow:w-full"
            />
          </ScreenRow>
          <ScreenRow gap={8}>
            <div className="grid min-w-0 gap-1">
              <p className="text-body font-medium text-ink">
                {inUseForButton.deleteName}
              </p>
              <p className="text-small text-pretty text-muted-ink">
                {deleteWords.description}
              </p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger
                render={
                  <Button
                    type="button"
                    size="small"
                    variant="outline"
                    color="digital-pink"
                    className="shrink-0"
                  />
                }
                aria-label={`${inUseWords.trigger} ${saved}`}>
                {inUseWords.trigger}
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>{`Delete ${saved}?`}</AlertDialogTitle>
                  <AlertDialogDescription>
                    {deleteWords.description}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel onClick={() => setLast(deleteWords.kept)}>
                    {deleteWords.cancel}
                  </AlertDialogCancel>
                  <AlertDialogAction
                    color="digital-pink"
                    onClick={() => setLast(deleteWords.deleted)}>
                    {deleteWords.action}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </ScreenRow>
        </ScreenList>
      </form>
    </Section>
  );
};
