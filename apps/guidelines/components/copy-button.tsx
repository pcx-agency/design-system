"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Fragment, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { seamParts } from "./code-seams";

type CopyButtonProps = {
  code: string;
  // The side the button lines up with. Its padding hangs out on that side, so the code aligns.
  // The end side moves to the start where a chip stacks its facts. The right side never moves.
  // The row side is the right side until a row stands its end under its name, below the narrow
  // width, where the row lines the code up on the left and the button keeps all its room.
  align?: "start" | "end" | "right" | "row";
  // True for a code longer than a line of a phone, such as the render of a trigger. Where its
  // row is narrower than it, the code breaks at a space into lines of even length, from the
  // start of the row, and it never runs past the row.
  isWrapping?: boolean;
};

const wrapping =
  "shrink justify-start text-start text-balance whitespace-normal";

// Below the wide width a code may break, but only at a space: a code of several words, such as a
// list of classes, breaks between them, from the start of the row and in lines of even length. A
// word never breaks inside itself, except a long one that can't fit a row, at one of its seams.
// On a desktop a code keeps to one line.
const belowWide =
  "max-wide:justify-start max-wide:text-start max-wide:text-balance max-wide:whitespace-normal";

// The pieces of one part of a word, each kept whole. Where a part has finer pieces, it stands as
// one block below the wide width: it moves to a line of its own first, and breaks between its
// pieces only where it is still wider than the row.
const pieces = function pieces(part: string[]) {
  if (part.length === 1) {
    return <span className="whitespace-nowrap">{part[0]}</span>;
  }
  return (
    <span className="max-wide:inline-block max-wide:max-w-full">
      {part.map((piece, place) => (
        <Fragment key={place}>
          {place === 0 ? null : (
            <wbr data-seam className="hidden max-wide:inline" />
          )}
          <span className="whitespace-nowrap">{piece}</span>
        </Fragment>
      ))}
    </span>
  );
};

// One word of a code. Where it has seams, it stands as one block below the wide width: it moves
// to a line of its own first, and breaks at a seam only where it alone is wider than the row.
const wholeWord = function wholeWord(word: string) {
  const parts = seamParts(word);
  if (parts.length === 1) return pieces(parts[0] ?? [word]);
  return (
    <span className="max-wide:inline-block max-wide:max-w-full">
      {parts.map((part, at) => (
        <Fragment key={at}>
          {at === 0 ? null : (
            <wbr data-seam className="hidden max-wide:inline" />
          )}
          {pieces(part)}
        </Fragment>
      ))}
    </span>
  );
};

// The code with each of its words kept whole, so a line breaks at a space first, and at a seam
// only where a word alone is wider than its row. The words stand in one span, so the button lays
// them out as one line of text. Each seam is marked, so the page checks read the pieces on either
// side of it as one word. A seam shows only below the wide width: a browser breaks a line at one
// even where the code keeps to one line.
const wordsKeptWhole = function wordsKeptWhole(code: string) {
  return (
    <span>
      {code.split(" ").map((word, place) => (
        <Fragment key={place}>
          {place === 0 ? null : " "}
          {wholeWord(word)}
        </Fragment>
      ))}
    </span>
  );
};

// Below the wide width a button may be as much wider than its row as its padding hangs out, so
// its code has the whole row. Without it, the button would stop short of the row's other edge,
// and its code would break where the row still had room.
const hanging = "max-wide:max-w-[calc(100%+--spacing(2))]";

const alignment = {
  start: `-ml-2 ${hanging}`,
  end: `-mr-2 max-wide:mr-0 max-wide:-ml-2 ${hanging}`,
  right: `-mr-2 ${hanging}`,
  row: `-mr-2 max-narrow:mr-0 ${hanging} max-narrow:max-w-full`,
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

  const words: Record<Outcome, ReactNode> = {
    idle: wordsKeptWhole(code),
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
          code can be copied by hand when the browser refuses the clipboard. Below the wide width,
          a code longer than its room breaks at a space, or a long word at a seam, rather than
          running past its button. */}
      <Button
        color="ink"
        variant="ghost"
        size="small"
        onClick={copy}
        aria-label={`Copy ${code}`}
        className={`h-auto max-w-full border-0 px-2 py-1 text-code font-medium select-text ${belowWide} ${alignment[align]} ${isWrapping ? wrapping : ""}`}>
        {words[outcome]}
      </Button>
      <span role="status" className="sr-only">
        {announcement[outcome]}
      </span>
    </Fragment>
  );
};
