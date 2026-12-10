import { layout } from "../../generated/layout.ts";

// The widths of the window, read from the layout tokens, as plain data with no hook, so a page
// on the server and a measures file read them too. The hook in window-width.ts tells a part
// which side of one the window is on.

export type BreakpointKey = (typeof layout.breakpoints)[number]["key"];

// The widest window a named width covers, in pixels.
export const upToOf = function upToOf(key: BreakpointKey): number {
  const width = layout.breakpoints.find((breakpoint) => breakpoint.key === key);
  if (width === undefined) {
    throw new Error(`No width is named ${key}.`);
  }
  return width.upTo;
};

// The media query of a side of a named width: every window up to it, or every window past it,
// where the classes of the width, such as `tablet:flex`, start. The two sides meet at one
// number, as the classes of Tailwind do, so a window that zoom leaves at a fraction of a pixel
// between two whole widths is on one side, never on neither.
export const queryFor = function queryFor(
  side: "up-to" | "past",
  key: BreakpointKey,
): string {
  const start = String(upToOf(key) + 1);
  return side === "up-to" ? `(width < ${start}px)` : `(min-width: ${start}px)`;
};
