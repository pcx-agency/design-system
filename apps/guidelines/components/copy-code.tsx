"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { Fragment, useEffect, useRef, useState } from "react";

type CopyCodeProps = {
  // The code to show and to copy, as many lines as it has.
  code: string;
  // What the code is, for the name of the button, such as "the code of the cup".
  name: string;
};

type Outcome = "idle" | "copied" | "failed";

// A block of code with a button that copies it. The button says how the copy went for a
// moment, then reads "Copy" again. On a phone it is a full press target, and a long line of
// the code wraps, so the block never scrolls sideways.
export const CopyCode = function CopyCode({ code, name }: CopyCodeProps) {
  const [outcome, setOutcome] = useState<Outcome>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async function copy() {
    let next: Outcome = "copied";
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // The browser refused the clipboard. The code stays on the page to copy by hand.
      next = "failed";
    }
    setOutcome(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOutcome("idle"), 1200);
  };

  const words: Record<Outcome, string> = {
    idle: "Copy",
    copied: "Copied",
    failed: "Not copied",
  };

  return (
    <Fragment>
      <div className="overflow-hidden rounded-control border border-line">
        <div className="flex items-center justify-between gap-4 border-b border-line py-1.5 pr-2 pl-4">
          <p className="label">TypeScript</p>
          <Button
            color="ink"
            variant="ghost"
            size="small"
            onClick={copy}
            aria-label={`Copy ${name}`}
            className="max-tablet:min-h-11">
            {words[outcome]}
          </Button>
        </div>
        <pre className="overflow-x-auto p-4 text-code text-soft-ink max-phone:overflow-x-visible max-phone:wrap-break-word max-phone:whitespace-pre-wrap">
          <code>{code}</code>
        </pre>
      </div>
      <span role="status" className="sr-only">
        {outcome === "idle" ? "" : `${name} ${words[outcome].toLowerCase()}`}
      </span>
    </Fragment>
  );
};
