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
import type { ButtonProps } from "@pcx.agency/design-system/components/button";
import { Button } from "@pcx.agency/design-system/components/button";
import { useState } from "react";

import { deleteWords, leaveWords } from "./alert-dialog-data";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";

type PropsForChoice = {
  words: typeof leaveWords | typeof deleteWords;
  // The color of the trigger and of the action: the main color, or Digital Pink for a deletion.
  color: ButtonProps["color"];
  // Called with the choice the person made: to keep things as they are, or to act.
  onKeep: () => void;
  onAct: () => void;
};

// One alert dialog behind its trigger: the cancel stands first, so it takes the first focus,
// and the action stands last.
const Choice = function Choice({
  words,
  color,
  onKeep,
  onAct,
}: PropsForChoice) {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={<Button variant="outline" color={color} className="w-full" />}>
        {words.trigger}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{words.title}</AlertDialogTitle>
          <AlertDialogDescription>{words.description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onKeep}>{words.cancel}</AlertDialogCancel>
          <AlertDialogAction
            color={color === "ink" ? undefined : color}
            onClick={onAct}>
            {words.action}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

// Two choices a person must make before they go on: leaving the brief with changes unsaved, and
// deleting the project. Each is a row of the list, its trigger with its name, why it asks and
// the code that sets its look, so the two read as the specimens of every other list. The choice
// is read out beside the list.
export const AlertDialogConfirmation = function AlertDialogConfirmation() {
  const [choice, setChoice] = useState<string>(readoutWords.none);

  return (
    <Section
      id="confirmation"
      title="Confirmation"
      text="A choice a person must make before they go on. A press outside doesn’t close it: Escape, the cancel and the action do."
      head={
        <Readout label="Last action" className="mt-7">
          {choice}
        </Readout>
      }>
      <ul className="dash-between">
        <Row
          width="large"
          name={leaveWords.name}
          description={leaveWords.line}
          code={leaveWords.code}>
          <Choice
            words={leaveWords}
            color="ink"
            onKeep={() => setChoice(leaveWords.kept)}
            onAct={() => setChoice(leaveWords.left)}
          />
        </Row>
        <Row
          width="large"
          name={deleteWords.name}
          description={deleteWords.line}
          code={deleteWords.code}>
          <Choice
            words={deleteWords}
            color="digital-pink"
            onKeep={() => setChoice(deleteWords.kept)}
            onAct={() => setChoice(deleteWords.deleted)}
          />
        </Row>
      </ul>
    </Section>
  );
};
