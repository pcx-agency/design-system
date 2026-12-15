"use client";

import {
  RadioGroup,
  RadioGroupItem,
} from "@pcx.agency/design-system/components/radio-group";

import { ColorRowsForPart } from "./color-rows-for-part";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { radioGroupColors } from "./radio-group-data";

// Every color as a group of two circles, one row for each color. The second circle starts
// chosen, so both looks show at once. The groups are real: a press moves the choice. The color
// that is pointed at, or that the keyboard is on, is read out beside the rows.
export const RadioGroupColors = function RadioGroupColors() {
  return (
    <ColorRowsForPart
      text={`${inWords(radioGroupColors.length)} colors, each a group with one circle that is off and one that is chosen. Point at a circle to read its color, and press one to choose it.`}
      colors={radioGroupColors}>
      {(candidate, choose) => (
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
      )}
    </ColorRowsForPart>
  );
};
