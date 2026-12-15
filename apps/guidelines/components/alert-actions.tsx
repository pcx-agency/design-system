"use client";

import {
  Alert,
  AlertAction,
  AlertClose,
  AlertDescription,
  AlertTitle,
} from "@pcx.agency/design-system/components/alert";
import { Button } from "@pcx.agency/design-system/components/button";
import { useEffect, useRef, useState } from "react";

import {
  alertActionsReadout,
  alertOnButton,
  alertOnTwoButtons,
  alertThatCloses,
  alertWordsLinked,
  statusButtonColors,
} from "./alert-data";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";

// The four ways an alert offers a next step: one button, two buttons, a link in the words, and
// a close button. Each alert is as wide as the column, with its name and its words under it,
// and every press is read out at the head of the section. The alert that closes gives way to a
// button that brings it back, so the row never stands empty, and the focus moves to whichever
// button takes the place of the one that was pressed.
export const AlertActions = function AlertActions() {
  const [chosen, setChosen] = useState<string>(readoutWords.none);
  const [isShown, setIsShown] = useState(true);
  const [isPressed, setIsPressed] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const againButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isPressed) {
      (isShown ? closeButton : againButton).current?.focus();
    }
  }, [isShown, isPressed]);

  const show = function show(isNext: boolean) {
    setIsPressed(true);
    setIsShown(isNext);
    setChosen(isNext ? alertActionsReadout.shown : alertActionsReadout.closed);
  };

  return (
    <Section
      id="actions"
      title="Actions"
      text="An alert offers its next step under its words: one or two small buttons, or a link in the description. A close button stands at the end of the title."
      head={
        <Readout label={alertActionsReadout.label} className="mt-7">
          {chosen}
        </Readout>
      }>
      <ul className="dash-between">
        <Row
          width="full"
          name={alertOnButton.name}
          description={alertOnButton.description}
          code={alertOnButton.code}>
          <Alert status={alertOnButton.status} className="w-full">
            <AlertTitle>{alertOnButton.words.title}</AlertTitle>
            <AlertDescription>{alertOnButton.words.text}</AlertDescription>
            <AlertAction>
              <Button
                color={statusButtonColors[alertOnButton.status]}
                size="small"
                onClick={() => setChosen(alertOnButton.result)}>
                {alertOnButton.action}
              </Button>
            </AlertAction>
          </Alert>
        </Row>
        <Row
          width="full"
          name={alertOnTwoButtons.name}
          description={alertOnTwoButtons.description}
          code={alertOnTwoButtons.code}>
          <Alert status={alertOnTwoButtons.status} className="w-full">
            <AlertTitle>{alertOnTwoButtons.words.title}</AlertTitle>
            <AlertDescription>{alertOnTwoButtons.words.text}</AlertDescription>
            <AlertAction>
              <Button
                color={statusButtonColors[alertOnTwoButtons.status]}
                size="small"
                onClick={() => setChosen(alertOnTwoButtons.result)}>
                {alertOnTwoButtons.action}
              </Button>
              <Button
                variant="ghost"
                color="ink"
                size="small"
                onClick={() => setChosen(alertOnTwoButtons.laterResult)}>
                {alertOnTwoButtons.second}
              </Button>
            </AlertAction>
          </Alert>
        </Row>
        <Row
          width="full"
          name={alertWordsLinked.name}
          description={alertWordsLinked.description}
          code={alertWordsLinked.code}>
          <Alert status={alertWordsLinked.status} className="w-full">
            <AlertTitle>{alertWordsLinked.title}</AlertTitle>
            <AlertDescription>
              {alertWordsLinked.before}
              <a href="#in-use">{alertWordsLinked.link}</a>
              {alertWordsLinked.after}
            </AlertDescription>
          </Alert>
        </Row>
        <Row
          width="full"
          name={alertThatCloses.name}
          description={alertThatCloses.description}
          code={alertThatCloses.code}>
          {isShown ? (
            <Alert status={alertThatCloses.status} className="w-full">
              <AlertTitle>{alertThatCloses.words.title}</AlertTitle>
              <AlertDescription>{alertThatCloses.words.text}</AlertDescription>
              <AlertClose
                label={alertThatCloses.label}
                ref={closeButton}
                onClick={() => show(false)}
              />
            </Alert>
          ) : (
            <Button
              variant="outline"
              color="ink"
              size="small"
              ref={againButton}
              onClick={() => show(true)}>
              {alertThatCloses.again}
            </Button>
          )}
        </Row>
      </ul>
    </Section>
  );
};
