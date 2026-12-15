"use client";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@pcx.agency/design-system/components/alert";
import { Button } from "@pcx.agency/design-system/components/button";
import { statusMarks } from "@pcx.agency/design-system/components/status-marks";
import { Fragment, useState } from "react";

import { alertAgain, alertHeard, alertHearing } from "./alert-data";
import type { AlertHearing } from "./alert-data";
import { Row } from "./row";
import { Section } from "./section";

type PropsForHeard = { hearing: AlertHearing };

// One alert, what a screen reader says for it, and the button that says it again. A screen
// reader reads what is put into an alert that is already in the page, never an alert that was
// there when the page loaded. So the alert stays, and each press puts its words in again: their
// key changes, and nothing around them moves. The alert is read whole, its status first.
const Heard = function Heard({ hearing }: PropsForHeard) {
  const [count, setCount] = useState(0);
  const { word } = statusMarks[hearing.status];

  return (
    <div className="grid w-full gap-5">
      <Alert status={hearing.status} isUrgent={hearing.isUrgent}>
        <Fragment key={count}>
          <AlertTitle>{hearing.words.title}</AlertTitle>
          <AlertDescription>{hearing.words.text}</AlertDescription>
        </Fragment>
      </Alert>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <p className="min-w-0 flex-1 basis-80 text-reading text-pretty text-muted-ink">
          <span className="font-semi-bold text-ink">{alertHeard}: </span>
          {`“${word}: ${hearing.words.title}. ${hearing.words.text}”`}
        </p>
        <Button
          variant="outline"
          color="ink"
          size="small"
          onClick={() => setCount(count + 1)}>
          {alertAgain}
        </Button>
      </div>
    </div>
  );
};

// The two roles an alert can have, one in each row, so the difference can be heard with a
// screen reader on.
export const AlertUrgent = function AlertUrgent() {
  return (
    <Section
      id="polite-and-urgent"
      title="Polite and urgent"
      text="An alert is read when its words are put into the page, never as the page loads. Press the button under each one, with a screen reader on, to hear the difference.">
      <ul className="dash-between">
        {alertHearing.map((hearing) => (
          <Row
            key={hearing.key}
            width="full"
            name={hearing.name}
            description={hearing.description}
            code={hearing.code}>
            <Heard hearing={hearing} />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
