"use client";

import { Check } from "@pcx.agency/design-system/components/check";

import { colorsForCheck } from "./check-data";
import { ColorRowsForPart } from "./color-rows-for-part";
import { inWords } from "./opening-facts";

const columns = [
  { key: "off", name: "Off" },
  { key: "on", name: "On" },
  { key: "indeterminate", name: "Indeterminate" },
] as const;

// Every color in its three looks, one row for each color. The boxes are real: an off box and
// an on box turn on and off. The color that is pointed at, or that the keyboard is on, is read
// out beside the rows.
export const ColorsForCheck = function ColorsForCheck() {
  return (
    <ColorRowsForPart
      text={`${inWords(colorsForCheck.length)} colors, each off, on and indeterminate. Point at a box to read its color. Press one to turn it on or off.`}
      colors={colorsForCheck}>
      {(candidate, choose) => (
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
      )}
    </ColorRowsForPart>
  );
};
