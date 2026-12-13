"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { IconCheck } from "@pcx-agency/design-system/components/icons";
import { Fragment, useEffect, useRef, useState } from "react";

import { actionIcons } from "./story-marks";

type Outcome = "idle" | "copied" | "failed";

// A button that copies a text and says for a moment how the copy went, with the copy mark
// beside its words, which turns to a check once the text is copied.
export const CopyTextButton = function CopyTextButton({
  text,
  label,
}: {
  text: string;
  label: string;
}) {
  const [outcome, setOutcome] = useState<Outcome>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async function copy() {
    let next: Outcome = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // The browser refused the clipboard. The text stays on the page to copy by hand.
      next = "failed";
    }
    setOutcome(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOutcome("idle"), 1200);
  };

  const words: Record<Outcome, string> = {
    idle: label,
    copied: "Copied",
    failed: "Not copied",
  };

  return (
    <Fragment>
      <Button color="ink" size="large" onClick={copy}>
        {/* The copy mark, and the check once the text is copied. */}
        {outcome === "copied" ? (
          <IconCheck data-icon="inline-start" aria-hidden="true" />
        ) : (
          <actionIcons.copy data-icon="inline-start" />
        )}
        {/* The button fits its words, so it shrinks to "Copied" and grows back. */}
        {words[outcome]}
      </Button>
      <span role="status" className="sr-only">
        {outcome === "idle" ? "" : words[outcome]}
      </span>
    </Fragment>
  );
};
