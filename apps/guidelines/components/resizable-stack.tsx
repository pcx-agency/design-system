"use client";

import { layout } from "@pcx.agency/design-system/layout";
import { useSyncExternalStore } from "react";

// Two panels side by side are too narrow on a phone, so every example stands stacked up to the
// tablet width, the width up to which the blocks of the page stack too.
const tablet = layout.breakpoints.find((step) => step.key === "tablet");
const query = `(max-width: ${tablet?.upTo ?? 0}px)`;

const subscribe = function subscribe(onChange: () => void) {
  const list = window.matchMedia(query);
  list.addEventListener("change", onChange);
  return () => list.removeEventListener("change", onChange);
};

const isNarrow = function isNarrow(): boolean {
  return window.matchMedia(query).matches;
};

// The server can't know the width of the window, and the first draw in the browser follows it.
const isUnknown = function isUnknown(): undefined {
  return undefined;
};

// Whether the window is narrower than the tablet width, where the examples stand stacked. It
// reads the window after the page loads, so it never touches it while a module loads. Until
// then the panels stand side by side, and a narrow window keeps their room but hides them, so
// they never show side by side first and then turn. The frame of an example takes its height
// from a class for each width, so the page never moves when they turn.
export const useStacking = function useStacking() {
  const isWindowNarrow = useSyncExternalStore<boolean | undefined>(
    subscribe,
    isNarrow,
    isUnknown,
  );
  return {
    isStacked: isWindowNarrow === true,
    hiddenBeforeRead:
      isWindowNarrow === undefined ? "max-tablet:invisible" : "",
  };
};
