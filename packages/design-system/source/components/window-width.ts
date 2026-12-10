"use client";

import { useCallback, useSyncExternalStore } from "react";

import { queryFor } from "./window-widths.ts";
import type { BreakpointKey } from "./window-widths.ts";

// Whether the window is up to a width of the layout tokens, or past it, as a hook. A part that
// changes what it draws at a width reads it here, so it follows the same widths as the classes,
// such as `max-tablet`.

const onServer = function onServer(): boolean {
  return false;
};

// Whether the window is on a side of a named width. The server knows no window, so it says no,
// and the part reads the window once it is in the browser. It listens to the list of the media
// query, never to the window, and touches the window only when React calls it.
export const useIsWindow = function useIsWindow(
  side: "up-to" | "past",
  key: BreakpointKey,
): boolean {
  const query = queryFor(side, key);
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  const now = useCallback(() => window.matchMedia(query).matches, [query]);
  return useSyncExternalStore(subscribe, now, onServer);
};
