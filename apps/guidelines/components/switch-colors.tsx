"use client";

import { Switch } from "@pcx-agency/design-system/components/switch";
import { useState } from "react";

import { ColorRows } from "./color-rows";
import { inWords } from "./opening-facts";
import type { PartColor } from "./part-colors";
import { colorsForSwitch } from "./switch-data";

const columns = [
  { key: "off", name: "Off" },
  { key: "on", name: "On" },
] as const;

// Every color off and on, one row for each color. The switches are real: each one turns on and
// off. The color that is pointed at, or that the keyboard is on, is read out beside the rows.
export const ColorsForSwitch = function ColorsForSwitch() {
  const [chosen, setChosen] = useState<PartColor["key"]>("electric-blue");
  const entry =
    colorsForSwitch.find((candidate) => candidate.key === chosen) ??
    colorsForSwitch[0];

  if (entry === undefined) {
    return null;
  }

  return (
    <ColorRows
      id="colors"
      title="Colors"
      text={`${inWords(colorsForSwitch.length)} colors, each off and on. Point at a switch to read its color. Press one to turn it on or off.`}
      colors={colorsForSwitch}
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
                <Switch
                  color={candidate.key}
                  defaultChecked={column.key === "on"}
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
