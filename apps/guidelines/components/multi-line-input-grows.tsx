"use client";

import { MultiLineInput } from "@pcx-agency/design-system/components/multi-line-input";
import { useState } from "react";

import { CopyButton } from "./copy-button";
import { projectStory } from "./project-story";
import { Section } from "./section";

const notes = [
  {
    key: "text",
    name: "With its text",
    description:
      "Where the browser can, the multi-line input grows as lines are added, and shrinks back to its least height when they go. It never shows a scroll bar for a few lines.",
    code: "field-sizing-content",
  },
  {
    key: "drag",
    name: "By the hand",
    description:
      "A person can drag its corner to make it taller. It never changes its width, so the page can't be broken by it.",
    code: "resize-y",
  },
];

// A live multi-line input, with the number of lines beside it, so growth can be seen as it happens.
export const MultiLineInputGrows = function MultiLineInputGrows() {
  const [text, setText] = useState("");
  const lines = text === "" ? 0 : text.split("\n").length;

  return (
    <Section
      id="grows"
      title="How it grows"
      text="Type a few lines in the multi-line input, and watch its height follow."
      head={
        <p
          className="mt-7 dash-top pt-6 text-title text-ink tabular-nums"
          aria-live="polite">
          {lines}
          <span className="ml-3 text-small text-muted-ink">
            {lines === 1 ? "line" : "lines"}
          </span>
        </p>
      }>
      <div>
        <MultiLineInput
          aria-label={projectStory.brief.label}
          placeholder={projectStory.brief.placeholder}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </div>
      {/* The code stands on the middle line of its words, and below the narrow width it moves
          under them, as it does in a row. */}
      <ul className="mt-12 dash-between">
        {notes.map((note) => (
          <li
            key={note.key}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-8 gap-y-4 py-7 first:pt-0 last:pb-0 max-narrow:grid-cols-1">
            <div>
              <h3 className="text-heading text-ink">{note.name}</h3>
              <p className="mt-1 text-body text-pretty text-muted-ink">
                {note.description}
              </p>
            </div>
            <div className="flex max-narrow:-ml-2">
              <CopyButton code={note.code} align="right" />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
