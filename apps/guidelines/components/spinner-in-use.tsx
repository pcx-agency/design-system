"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Spinner } from "@pcx.agency/design-system/components/spinner";
import { useEffect, useRef, useState } from "react";

import { Readout } from "./readout";
import { Facts, ScreenHead } from "./screen";
import { Section } from "./section";
import { spinnerPublish as publish } from "./spinner-data";

type WebsiteState = "draft" | "publishing" | "live";

// The website of the project in the sample tool, with the button that publishes it. A press
// starts the wait: the button waits and spins before the word "Publishing", in its full color,
// and it keeps the focus, so a person on the keyboard stays where they were. The state of the
// website is read out beside the screen: what is under way, then that the website is live, and
// a screen reader hears each change once.
export const SpinnerInUse = function SpinnerInUse() {
  const [state, setState] = useState<WebsiteState>("draft");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isBusy = state === "publishing";

  // A publish still under way when the page goes is dropped with it.
  useEffect(() => () => clearTimeout(timer.current), []);

  const start = function start() {
    if (isBusy) {
      return;
    }
    setState("publishing");
    timer.current = setTimeout(() => setState("live"), publish.wait);
  };

  const words = {
    draft: publish.waiting,
    publishing: publish.publishing,
    live: publish.done,
  }[state];

  return (
    <Section
      id="in-use"
      title="In use"
      isCentered
      text="The website of a project, ready to go live. A press starts the wait, the button spins while the tool publishes, and the state then says it is done."
      head={
        <Readout label={publish.stateTerm} className="mt-7">
          {words}
        </Readout>
      }>
      {/* The screen stands in the middle of the section, as narrow as the examples above it. */}
      <div className="grid w-full max-w-lg">
        <ScreenHead
          title={publish.title}
          text={state === "live" ? publish.after : publish.before}>
          <Button type="button" isWaiting={isBusy} onClick={start}>
            {/* Both words stand in one cell and the one not in use is hidden, the spinner with
                its word, so the button keeps the width of the longer one and never moves. */}
            <span className="grid justify-items-center *:col-start-1 *:row-start-1">
              <span
                className={`flex items-center gap-2 ${isBusy ? "" : "invisible"}`}>
                <Spinner label="" />
                {publish.busy}
              </span>
              <span className={isBusy ? "invisible" : ""}>
                {publish.action}
              </span>
            </span>
          </Button>
        </ScreenHead>
        <Facts hasLineAbove items={publish.facts} />
      </div>
    </Section>
  );
};
