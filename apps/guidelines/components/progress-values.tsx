"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@pcx.agency/design-system/components/progress";
import { progressMeasures } from "@pcx.agency/design-system/measures/progress";
import { useState } from "react";

import { valueMoved, pagesReady } from "./progress-data";
import { Readout } from "./readout";
import { Row } from "./row";
import { Section } from "./section";

const buttons = "mt-4 flex gap-2";

// Two ways of giving a value, one row each. The first is moved by two buttons, and the value
// is read out in the head of the section. The second counts whole pages, so it takes its own
// range and its own words for the value.
export const ProgressValues = function ProgressValues() {
  const [value, setValue] = useState<number>(valueMoved.start);

  const move = function move(change: number) {
    setValue((current) => Math.min(100, Math.max(0, current + change)));
  };

  return (
    <Section
      id="values"
      title="Values"
      text="A progress takes a number, from zero to one hundred unless the range says otherwise. Press the buttons to move it, and read the value as it changes."
      head={
        <Readout label="Value" className="mt-7">
          {value}%
        </Readout>
      }>
      <ul className="dash-between">
        <Row
          width="field-large"
          name="Percent"
          description={`The indicator grows over ${progressMeasures.motion} milliseconds, so a change reads as movement. With reduced motion it jumps to the new width.`}
          code="value={40}"
          belowControl={
            <div className={buttons}>
              <Button
                variant="outline"
                size="small"
                onClick={() => {
                  move(-valueMoved.step);
                }}>
                Send less
              </Button>
              <Button
                variant="outline"
                size="small"
                onClick={() => {
                  move(valueMoved.step);
                }}>
                Send more
              </Button>
            </div>
          }>
          <Progress value={value}>
            <ProgressLabel>Files sent</ProgressLabel>
            <ProgressValue />
          </Progress>
        </Row>
        <Row
          width="field-large"
          name="Range"
          description="A task can count whole things instead. The range gives the most, and the value is written in the words of the task."
          code={`max={${pagesReady.total}}`}>
          <Progress
            value={pagesReady.done}
            max={pagesReady.total}
            getAriaValueText={(_formatted, current) =>
              `${current} of ${pagesReady.total} pages`
            }>
            <ProgressLabel>{pagesReady.label}</ProgressLabel>
            <ProgressValue>
              {(_formatted, current) => `${current} of ${pagesReady.total}`}
            </ProgressValue>
          </Progress>
        </Row>
      </ul>
    </Section>
  );
};
