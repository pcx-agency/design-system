"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { IconSuccess } from "@pcx-agency/design-system/components/icons";
import { Spinner } from "@pcx-agency/design-system/components/spinner";
import { useEffect, useRef, useState } from "react";

import { Facts, ScreenHead } from "./screen";
import { Section } from "./section";
import { spinnerPublish as publish } from "./spinner-data";

type WebsiteState = "draft" | "publishing" | "live";

// The website of the project in the sample tool, with the button that publishes it. A press
// starts the wait: the button waits and spins before the word "Publishing", in its full color,
// and it keeps the focus, so a person on the keyboard stays where they were. The status of the
// website says what is under way, then that the website is live, and a screen reader hears
// each change once.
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

  const status = {
    draft: <span className="text-muted-ink">{publish.waiting}</span>,
    publishing: <span className="text-ink">{publish.publishing}</span>,
    live: (
      <span className="inline-flex items-center gap-2 font-semi-bold text-success-ink">
        <IconSuccess className="size-4 shrink-0" />
        {publish.done}
      </span>
    ),
  }[state];

  return (
    <Section
      id="in-use"
      title="In use"
      text="The website of a project, ready to go live. A press starts the wait, the button spins while the tool publishes, and the status then says it is done.">
      <div className="grid">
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
        <Facts
          hasLineAbove
          items={[
            ...publish.facts,
            {
              term: publish.statusTerm,
              value: <span role="status">{status}</span>,
            },
          ]}
        />
      </div>
    </Section>
  );
};
