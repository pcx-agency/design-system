"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

// The lines of the code in the code theme, for a client component. It shows the plain lines at
// once and the colored ones when the highlighter has loaded. The highlighter is loaded only
// here, the first time a block asks, so a page that colors its code on the server never sends
// it to the browser.
export const useCodeHighlight = function useCodeHighlight(
  code: string,
  language: string,
): ReactNode[] {
  const [highlighted, setHighlighted] = useState<{
    key: string;
    lines: ReactNode[];
  } | null>(null);
  const key = `${language}\n${code}`;

  useEffect(() => {
    let isCancelled = false;
    import("../code-highlighter.ts")
      .then(({ highlightCode }) => highlightCode(code, language))
      .then((lines) => {
        if (!isCancelled && lines !== null) setHighlighted({ key, lines });
      })
      .catch(() => {
        // The highlighter didn't load. The code stays plain, and still reads.
      });
    return () => {
      isCancelled = true;
    };
  }, [code, language, key]);

  return highlighted?.key === key
    ? highlighted.lines
    : code.replace(/\n$/, "").split("\n");
};
