"use client";

import { Check } from "@pcx-agency/design-system/components/check";
import { useState } from "react";

import { colorsForCheck } from "./check-data";
import { ColorRows } from "./color-rows";
import { inWords } from "./opening-facts";
import type { PartColor } from "./part-colors";

const columns = [
  { key: "off", name: "Off" },
  { key: "on", name: "On" },
  { key: "indeterminate", name: "Indeterminate" },
] as const;

// Every color in its three looks, one row for each color. The boxes are real: an off box and
// an on box turn on and off. The color that is pointed at, or that the keyboard is on, is read
// out beside the rows.
export const ColorsForCheck = function ColorsForCheck() {
  const [chosen, setChosen] = useState<PartColor["key"]>("electric-blue");
  const entry =
    colorsForCheck.find((candidate) => candidate.key === chosen) ??
    colorsForCheck[0];

  if (entry === undefined) {
    return null;
  }

  return (
    <ColorRows
      id="colors"
      title="Colors"
      text={`${inWords(colorsForCheck.length)} colors, each off, on and indeterminate. Point at a box to read its color. Press one to turn it on or off.`}
      colors={colorsForCheck}
      readouts={[
        {
          name: entry.nameInFull,
          code: `color="${entry.key}"`,
          note: entry.note,
        },
      ]}>
      {(candidate) => {
        const choose = function choose() {
          setChosen(candidate.key);
        };
        return (
          <div className="flex gap-4">
            {columns.map((column) => (
              <span key={column.key} className="flex">
                <Check
                  color={candidate.key}
                  defaultChecked={column.key === "on"}
                  indeterminate={column.key === "indeterminate"}
                  aria-label={`${candidate.nameInFull}, ${column.name.toLowerCase()}`}
                  onPointerEnter={choose}
                  onFocus={choose}
                />
              </span>
            ))}
          </div>
        );
      }}
    </ColorRows>
  );
};
