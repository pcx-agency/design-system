"use client";

import { Switch } from "@pcx.agency/design-system/components/switch";

import { ColorRowsForPart } from "./color-rows-for-part";
import { inWords } from "./opening-facts";
import { colorsForSwitch } from "./switch-data";

const columns = [
  { key: "off", name: "Off" },
  { key: "on", name: "On" },
] as const;

// Every color off and on, one row for each color. The switches are real: each one turns on and
// off. The color that is pointed at, or that the keyboard is on, is read out beside the rows.
export const ColorsForSwitch = function ColorsForSwitch() {
  return (
    <ColorRowsForPart
      text={`${inWords(colorsForSwitch.length)} colors, each off and on. Point at a switch to read its color. Press one to turn it on or off.`}
      colors={colorsForSwitch}>
      {(candidate, choose) => (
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
      )}
    </ColorRowsForPart>
  );
};
