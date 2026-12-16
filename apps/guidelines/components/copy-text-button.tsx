"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { IconCheck } from "@pcx.agency/design-system/components/icons";
import { Fragment } from "react";

import { actionIcons } from "./story-marks";
import { useCopy } from "./use-copy";
import type { CopyOutcome } from "./use-copy";

// A button that copies a text and says for a moment how the copy went, with the copy mark
// beside its words, which turns to a check once the text is copied.
export const CopyTextButton = function CopyTextButton({
  text,
  label,
}: {
  text: string;
  label: string;
}) {
  const { outcome, copy } = useCopy();

  const words: Record<CopyOutcome, string> = {
    idle: label,
    copied: "Copied",
    failed: "Not copied",
  };

  return (
    <Fragment>
      <Button color="ink" size="large" onClick={() => copy(text)}>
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
