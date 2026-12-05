"use client";

import { useEffect, useRef, useState } from "react";

type CopyButtonProps = { code: string };

// A color code that copies itself. It reads "Copied" for a moment, then the code again.
export const CopyButton = function CopyButton({ code }: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async function copy() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      return;
    }
    setIsCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setIsCopied(false), 1200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${code}`}
      className="-mr-2 rounded-md px-2 py-1 code transition-colors duration-140 hover:bg-muted-ink/14 max-wide:mr-0 max-wide:-ml-2">
      {isCopied ? "Copied" : code}
    </button>
  );
};
