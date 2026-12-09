"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@pcx-agency/design-system/components/progress";
import { useState } from "react";

import { pace, uploads, valueAt } from "./progress-data";
import type { Upload } from "./progress-data";
import { useTick } from "./progress-timer";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenRow } from "./screen";
import { Section } from "./section";

type PropsForRowForUpload = {
  upload: Upload;
  // Told what happened to the file, in words, for the read-out.
  onEvent: (event: string) => void;
};

// One file on its way up: its name and its value over the track, the size and the person under
// them, and Cancel at the end. It counts by itself. Cancel stops the count, and the value then
// says so. A file that is done says "Done" where the number was.
const RowForUpload = function RowForUpload({
  upload,
  onEvent,
}: PropsForRowForUpload) {
  const [ticks, setTicks] = useState(0);
  const [isCanceled, setIsCanceled] = useState(false);
  const value = valueAt(ticks, upload.hold, upload.step);
  const isDone = value === 100;
  // A canceled file stands still: it keeps the value it had, and one with no known value yet
  // shows an empty track, so no block slides beside "Canceled".
  const valueShown = isCanceled ? (value ?? 0) : value;

  useTick(!isCanceled && !isDone, pace, () => {
    setTicks(ticks + 1);
    if (valueAt(ticks + 1, upload.hold, upload.step) === 100) {
      onEvent(`${upload.name}, done`);
    }
  });

  const cancel = function cancel() {
    setIsCanceled(true);
    onEvent(`${upload.name}, canceled`);
  };

  return (
    <ScreenRow>
      <div className="min-w-0 flex-1">
        <Progress value={valueShown}>
          <ProgressLabel>{upload.name}</ProgressLabel>
          <ProgressValue>
            {(formatted) => {
              if (isCanceled) {
                return "Canceled";
              }
              return isDone ? "Done" : formatted;
            }}
          </ProgressValue>
        </Progress>
        <p className="mt-2 text-small text-muted-ink">
          {upload.size}, added by {upload.by}
        </p>
      </div>
      <Button
        variant="ghost"
        color="ink"
        size="small"
        disabled={isCanceled || isDone}
        aria-label={`Cancel the upload of ${upload.name}`}
        onClick={cancel}>
        {projectStory.change.cancel}
      </Button>
    </ScreenRow>
  );
};

// The files of a project on their way up, in the sample tool. Each counts by itself, and the
// last one has no known end until the server has checked it. Cancel stops one file. The button
// at the end of the head sends them all again, and what happened last is read out beside it.
export const ProgressInUse = function ProgressInUse() {
  const [round, setRound] = useState(0);
  const [last, setLast] = useState<string>(readoutWords.none);

  return (
    <Section
      id="in-use"
      title="In use"
      text="Three files go up to the project, each with its own value. The last one waits for the server before it can count."
      head={
        <Readout label="Last upload" className="mt-7">
          {last}
        </Readout>
      }>
      <ScreenHead
        title="Project files"
        text={`Files for ${projectStory.name.value} go up one by one, and the team opens each as it arrives.`}>
        <Button
          size="small"
          onClick={() => {
            setRound(round + 1);
            setLast(readoutWords.none);
          }}>
          Upload again
        </Button>
      </ScreenHead>
      <ScreenList>
        {uploads.map((upload) => (
          <RowForUpload
            key={`${round}-${upload.key}`}
            upload={upload}
            onEvent={setLast}
          />
        ))}
      </ScreenList>
    </Section>
  );
};
