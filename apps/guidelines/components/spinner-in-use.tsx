"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Spinner } from "@pcx.agency/design-system/components/spinner";
import { useEffect, useRef, useState } from "react";

import { storyReview } from "./project-story";
import { Readout } from "./readout";
import { RowInCheck } from "./review-rows";
import { ScreenHead, ScreenList } from "./screen";
import { Section } from "./section";
import { loadingTime } from "./skeleton-data";

const { speed } = storyReview;

type RunState = "idle" | "running" | "done";

// What the read-out says in each state of the check.
const stateWords: Record<RunState, string> = {
  idle: speed.none,
  running: speed.running,
  done: "Every page checked",
};

// The check of speed that the review tool runs over the pages of a store. A press starts the
// wait: the button waits and spins before the words "Checking the pages", in its full color,
// and it keeps the focus, so a person on the keyboard stays where they were. The rows keep their
// place and their height, and each shows its time, its bar and its verdict once the check ends.
// The state of the check is read out beside the screen, and a screen reader hears each change
// once.
export const SpinnerInUse = function SpinnerInUse() {
  const [state, setState] = useState<RunState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isBusy = state === "running";

  // A check still under way when the page goes is dropped with it.
  useEffect(() => () => clearTimeout(timer.current), []);

  const start = function start() {
    if (isBusy) {
      return;
    }
    setState("running");
    timer.current = setTimeout(() => setState("done"), loadingTime);
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="The check of speed over the pages of a store. A press starts the wait, the button spins while the tool checks, and each row then shows the time of its page."
      head={
        <Readout label="Check" className="mt-7">
          {stateWords[state]}
        </Readout>
      }>
      <ScreenHead title={speed.title} text={speed.line}>
        <Button type="button" size="small" isWaiting={isBusy} onClick={start}>
          {/* Both words stand in one cell and the one not in use is hidden, the spinner with
              its words, so the button keeps the width of the longer one and never moves. */}
          <span className="grid justify-items-center *:col-start-1 *:row-start-1">
            <span
              className={`flex items-center gap-1.5 ${isBusy ? "" : "invisible"}`}>
              <Spinner label="" />
              {speed.running}
            </span>
            <span className={isBusy ? "invisible" : ""}>{speed.run}</span>
          </span>
        </Button>
      </ScreenHead>
      <ScreenList>
        {speed.results.map((result) => (
          <RowInCheck
            key={result.key}
            result={result}
            isChecked={state === "done"}
          />
        ))}
      </ScreenList>
    </Section>
  );
};
