"use client";

import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx.agency/design-system/components/toggle-group";
import { useState } from "react";

import { CopyButton } from "./copy-button";
import {
  ExampleIconBold,
  ExampleIconItalic,
  ExampleIconUnderline,
} from "./example-icons";
import { Readout } from "./readout";
import { Section } from "./section";
import { bordersBetween, cell, threeCells } from "./three-cells";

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
// it changes. Each group stands in the middle of an area as tall as the column, the tallest of
// the three, so the groups share one middle line and the names under them start on one line.
// The group of one choice has two items, so it fits its cell at every width where the cells
// stand side by side.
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
      <div className={`grow ${threeCells}`}>
        <article className={`${cell} ${bordersBetween[0]}`}>
          <div className="flex h-28 items-center">
            <ToggleGroup
              color="electric-blue"
              value={one}
              onValueChange={keepLast(setOne)}
              aria-label="View">
              <ToggleGroupItem value="list">List</ToggleGroupItem>
              <ToggleGroupItem value="board">Board</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <h3 className="mt-8 text-heading text-ink">One choice</h3>
          <div className="mt-1 flex">
            <CopyButton code="multiple={false}" align="start" />
          </div>
          <Readout label="Value" className="mt-8">
            {sayValue(one)}
          </Readout>
        </article>
        <article className={`${cell} ${bordersBetween[1]}`}>
          <div className="flex h-28 items-center">
            <ToggleGroup
              multiple
              variant="outline"
              color="digital-pink"
              value={many}
              onValueChange={setMany}
              aria-label="Text style">
              <ToggleGroupItem value="bold" aria-label="Bold">
                <ExampleIconBold />
              </ToggleGroupItem>
              <ToggleGroupItem value="italic" aria-label="Italic">
                <ExampleIconItalic />
              </ToggleGroupItem>
              <ToggleGroupItem value="underline" aria-label="Underline">
                <ExampleIconUnderline />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          <h3 className="mt-8 text-heading text-ink">Many</h3>
          <div className="mt-1 flex">
            <CopyButton code="multiple" align="start" />
          </div>
          <Readout label="Value" className="mt-8">
            {sayValue(many)}
          </Readout>
        </article>
        <article className={`${cell} ${bordersBetween[2]}`}>
          <div className="flex h-28 items-center">
            <ToggleGroup
              orientation="vertical"
              value={column}
              onValueChange={keepLast(setColumn)}
              aria-label="View">
              <ToggleGroupItem value="list">List</ToggleGroupItem>
              <ToggleGroupItem value="board">Board</ToggleGroupItem>
              <ToggleGroupItem value="calendar">Calendar</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <h3 className="mt-8 text-heading text-ink">Column</h3>
          <div className="mt-1 flex">
            <CopyButton code='orientation="vertical"' align="start" />
          </div>
          <Readout label="Value" className="mt-8">
            {sayValue(column)}
          </Readout>
        </article>
      </div>
    </Section>
  );
};
