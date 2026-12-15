"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Fragment, useEffect, useRef, useState } from "react";

type CopyButtonProps = {
  code: string;
  // The side the button lines up with. Its padding hangs out on that side, so the code aligns.
  // The end side moves to the start where a chip stacks its facts. The right side never moves.
  // The row side is the right side until a row stands its end under its name, below the narrow
  // width, where the row lines the code up on the left and the button keeps all its room.
  align?: "start" | "end" | "right" | "row";
  // True for a code longer than a line of a phone, such as the render of a trigger. Where its
  // row is narrower than it, the code breaks at a space into lines of even length, from the
  // start of the row, and it never runs past the row. A word longer than the row, such as a long
  // address, breaks inside itself.
  isWrapping?: boolean;
};

const wrapping =
  "shrink justify-start text-start text-balance whitespace-normal wrap-anywhere";

const alignment = {
  start: "-ml-2",
  end: "-mr-2 max-wide:mr-0 max-wide:-ml-2",
  right: "-mr-2",
  row: "-mr-2 max-narrow:mr-0",
} as const;

type Outcome = "idle" | "copied" | "failed";

// A code that copies itself. It says how the copy went for a moment, then reads the code again.
export const CopyButton = function CopyButton({
  code,
  align = "end",
  isWrapping = false,
}: CopyButtonProps) {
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
    idle: code,
    copied: "Copied",
    failed: "Not copied",
  };

  // The button keeps its name, so the result is announced from a status region beside it.
  const announcement: Record<Outcome, string> = {
    idle: "",
    copied: `${code} copied`,
    failed: `${code} not copied`,
  };

  return (
    <Fragment>
      {/* The quiet button, set small and in code type. Its text can still be selected, so the
          code can be copied by hand when the browser refuses the clipboard. On a phone, a code
          longer than its room breaks onto a second line rather than pushing the page sideways. */}
      <Button
        color="ink"
        variant="ghost"
        size="small"
        onClick={copy}
        aria-label={`Copy ${code}`}
        className={`h-auto max-w-full border-0 px-2 py-1 text-code font-medium select-text max-phone:whitespace-normal ${alignment[align]} ${isWrapping ? wrapping : "max-phone:wrap-break-word"}`}>
        {words[outcome]}
      </Button>
      <span role="status" className="sr-only">
        {announcement[outcome]}
      </span>
    </Fragment>
  );
};
