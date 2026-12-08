"use client";

import {
  RadioGroup,
  RadioGroupItem,
} from "@pcx-agency/design-system/components/radio-group";
import { useState } from "react";

import { ColorRows } from "./color-rows";
import { inWords } from "./opening-facts";
import type { PartColor } from "./part-colors";
import { projectStory } from "./project-story";
import { radioGroupColors } from "./radio-group-data";

// Every color as a group of two circles, one row for each color. The second circle starts
// chosen, so both looks show at once. The groups are real: a press moves the choice. The color
// that is pointed at, or that the keyboard is on, is read out beside the rows.
export const RadioGroupColors = function RadioGroupColors() {
  const [chosen, setChosen] = useState<PartColor["key"]>("electric-blue");
  const entry =
    radioGroupColors.find((candidate) => candidate.key === chosen) ??
    radioGroupColors[0];

  if (entry === undefined) {
    return null;
  }

  return (
    <ColorRows
      id="colors"
      title="Colors"
      text={`${inWords(radioGroupColors.length)} colors, each a group with one circle that is off and one that is chosen. Point at a circle to read its color, and press one to choose it.`}
      colors={radioGroupColors}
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
          <RadioGroup
            orientation="horizontal"
            color={candidate.key}
            defaultValue={projectStory.access.choices[1].value}
            aria-label={`${projectStory.access.label}, ${candidate.nameInFull}`}>
            <RadioGroupItem
              value={projectStory.access.choices[0].value}
              aria-label={projectStory.access.choices[0].label}
              onPointerEnter={choose}
              onFocus={choose}
            />
            <RadioGroupItem
              value={projectStory.access.choices[1].value}
              aria-label={projectStory.access.choices[1].label}
              onPointerEnter={choose}
              onFocus={choose}
            />
          </RadioGroup>
        );
      }}
    </ColorRows>
  );
};
