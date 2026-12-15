"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@pcx.agency/design-system/components/progress";
import { progressMeasures } from "@pcx.agency/design-system/measures/progress";
import { useState } from "react";

import { fileChecked, filePrepared, pace, valueAt } from "./progress-data";
import { useTick } from "./progress-timer";
import { Row } from "./row";
import { Section } from "./section";

// Two rows on a value that no one knows. The first never learns it. The second learns it after
// a few moments, as a file does once the server has checked it: the block stops sliding and the
// indicator starts at the start of the track.
export const ProgressUnknown = function ProgressUnknown() {
  const [ticks, setTicks] = useState(0);
  const value = valueAt(ticks, fileChecked.hold, fileChecked.step);
  const isDone = value === 100;

  useTick(!isDone, pace, () => {
    setTicks(ticks + 1);
  });

  return (
    <Section
      id="unknown"
      title="Unknown"
      text="When no one knows how far the work is, the value is null and a block slides along the track. Nothing says a number it does not have.">
      <ul className="dash-between">
        <Row
          width="field-large"
          name="No known end"
          description={`A block one third of the track wide slides from the start to the end every ${progressMeasures.slide} milliseconds. With reduced motion it stands still in the middle.`}
          code="value={null}">
          <Progress value={null}>
            <ProgressLabel>{filePrepared.label}</ProgressLabel>
          </Progress>
        </Row>
        <Row
          width="field-large"
          name="Becomes known"
          description="The same line takes a number once there is one. The block gives way to the indicator, which grows from the start."
          code="value={20}"
          belowControl={
            <div className="mt-4 flex gap-2">
              <Button
                variant="outline"
                size="small"
                onClick={() => {
                  setTicks(0);
                }}>
                Check again
              </Button>
            </div>
          }>
          <Progress value={value}>
            <ProgressLabel>{fileChecked.label}</ProgressLabel>
            <ProgressValue />
          </Progress>
        </Row>
      </ul>
    </Section>
  );
};
