"use client";

import { useEffect, useRef, useState } from "react";

// How a copy went: nothing copied yet, copied, or refused by the browser.
export type CopyOutcome = "idle" | "copied" | "failed";

// How long the outcome stands before the button reads as it did, in milliseconds.
const outcomeStands = 1200;

// Copies a text, and says for a moment how the copy went. Where the browser refuses the
// clipboard, the text stays on the page to copy by hand.
export const useCopy = function useCopy() {
  const [outcome, setOutcome] = useState<CopyOutcome>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async function copy(text: string) {
    let next: CopyOutcome = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "failed";
    }
    setOutcome(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOutcome("idle"), outcomeStands);
  };

  return { outcome, copy };
};
