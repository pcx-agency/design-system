"use client";

import { useEffect, useRef, useState } from "react";

type CopyButtonProps = { code: string };

type Outcome = "idle" | "copied" | "failed";

// A color code that copies itself. It says how the copy went for a moment, then reads the code again.
export const CopyButton = function CopyButton({ code }: CopyButtonProps) {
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

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${code}`}
      className="-mr-2 rounded-md px-2 py-1 code transition-colors duration-140 hover:bg-muted-ink/14 max-wide:mr-0 max-wide:-ml-2">
      {words[outcome]}
    </button>
  );
};
