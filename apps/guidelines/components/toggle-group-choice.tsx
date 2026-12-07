"use client";

import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx-agency/design-system/components/toggle-group";
import { Bold, Italic, Underline } from "lucide-react";
import { useState } from "react";

import { CopyButton } from "./copy-button";
import { Section } from "./section";

// A group with one choice ends with nothing chosen when the item that is on is pressed again.
// These groups keep the last choice, so they store the next value only when it isn't empty.
const keepLast = function keepLast(
  store: (next: string[]) => void,
): (next: string[]) => void {
  return function change(next: string[]) {
    if (next.length > 0) {
      store(next);
    }
  };
};

const sayValue = function sayValue(value: readonly string[]) {
  return value.length === 0 ? "Nothing chosen" : value.join(", ");
};

// One choice, and many. The groups are real, and the value of each is read out under it as
// it changes.
export const ToggleGroupChoice = function ToggleGroupChoice() {
  const [one, setOne] = useState<string[]>(["board"]);
  const [many, setMany] = useState<string[]>(["bold", "italic"]);
  const [column, setColumn] = useState<string[]>(["board"]);

  return (
    <Section
      id="choice"
      title="Choice"
      text="One item at a time, or any number with multiple. The group says its value as it changes, and a column keeps working with the arrow keys."
      isFlush>
      <div className="grid grow grid-cols-3 max-narrow:grid-cols-1">
        <article className="border-line px-frame-padding py-14 max-tablet:py-9">
          <div className="flex h-12 items-end">
            <ToggleGroup
              color="electric-blue"
              value={one}
              onValueChange={keepLast(setOne)}
              aria-label="View">
              <ToggleGroupItem value="list">List</ToggleGroupItem>
              <ToggleGroupItem value="board">Board</ToggleGroupItem>
              <ToggleGroupItem value="calendar">Calendar</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <h3 className="mt-8 text-heading text-ink">One choice</h3>
          <div className="mt-1 flex">
            <CopyButton code="multiple={false}" align="start" />
          </div>
          <p
            className="mt-4 text-small text-muted-ink tabular-nums"
            aria-live="polite">
            Value: {sayValue(one)}
          </p>
        </article>
        <article className="border-l border-line px-frame-padding py-14 max-tablet:py-9 max-narrow:border-t max-narrow:border-l-0">
          <div className="flex h-12 items-end">
            <ToggleGroup
              multiple
              variant="outline"
              color="digital-pink"
              value={many}
              onValueChange={setMany}
              aria-label="Text style">
              <ToggleGroupItem value="bold" aria-label="Bold">
                <Bold aria-hidden="true" />
              </ToggleGroupItem>
              <ToggleGroupItem value="italic" aria-label="Italic">
                <Italic aria-hidden="true" />
              </ToggleGroupItem>
              <ToggleGroupItem value="underline" aria-label="Underline">
                <Underline aria-hidden="true" />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          <h3 className="mt-8 text-heading text-ink">Many</h3>
          <div className="mt-1 flex">
            <CopyButton code="multiple" align="start" />
          </div>
          <p
            className="mt-4 text-small text-muted-ink tabular-nums"
            aria-live="polite">
            Value: {sayValue(many)}
          </p>
        </article>
        <article className="border-l border-line px-frame-padding py-14 max-tablet:py-9 max-narrow:border-t max-narrow:border-l-0">
          <div className="flex items-end">
            <ToggleGroup
              orientation="vertical"
              size="small"
              value={column}
              onValueChange={keepLast(setColumn)}
              aria-label="Layout">
              <ToggleGroupItem value="list">List</ToggleGroupItem>
              <ToggleGroupItem value="board">Board</ToggleGroupItem>
              <ToggleGroupItem value="calendar">Calendar</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <h3 className="mt-8 text-heading text-ink">Column</h3>
          <div className="mt-1 flex">
            <CopyButton code='orientation="vertical"' align="start" />
          </div>
          <p
            className="mt-4 text-small text-muted-ink tabular-nums"
            aria-live="polite">
            Value: {sayValue(column)}
          </p>
        </article>
      </div>
    </Section>
  );
};
