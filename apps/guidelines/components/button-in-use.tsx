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
} from "@pcx.agency/design-system/components/alert-dialog";
import { Button } from "@pcx.agency/design-system/components/button";
import { Input } from "@pcx.agency/design-system/components/input";
import { Label } from "@pcx.agency/design-system/components/label";
import { useState } from "react";

import { deleteWords, inUseWords } from "./alert-dialog-data";
import { inUseForButton } from "./button-data";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import {
  ScreenHead,
  ScreenList,
  ScreenRow,
  RowWords,
  ScreenFoot,
} from "./screen";
import { Section } from "./section";

const { name, change } = projectStory;

// The settings screen of the project in the sample tool, with the three kinds of action a
// screen holds. The main action under the name saves it, and the ghost action beside it puts
// back the name last saved. The button that deletes the project stands in a row of its own
// below them, in Digital Pink, and it asks first. What was done last is read out beside the screen.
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
        <ScreenHead title={saved} text={inUseForButton.text} />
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
        </ScreenList>
        <ScreenFoot>
          <Button
            type="button"
            variant="ghost"
            color="ink"
            onClick={() => {
              setValue(saved);
              setLast(inUseForButton.undone);
            }}>
            {change.cancel}
          </Button>
          <Button type="submit">{change.save}</Button>
        </ScreenFoot>
        <ScreenList className="mt-8">
          <ScreenRow gap={8}>
            <RowWords
              name={inUseForButton.deleteName}
              detail={deleteWords.description}
              isSentence
            />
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
