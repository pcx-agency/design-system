import {
  RadioGroup,
  RadioGroupItem,
} from "@pcx.agency/design-system/components/radio-group";

import { ColorRowsForPart } from "./color-rows-for-part";
import { projectStory } from "./project-story";

const choices = projectStory.access.choices.slice(0, 2);

// Every color as a group of two circles, one row for each color. The second circle starts
// chosen, so both looks show at once. The groups are real: a press moves the choice.
export const RadioGroupColors = function RadioGroupColors() {
  return (
    <ColorRowsForPart text="Each is a group of two here, with one circle chosen.">
      {(color) => (
        <RadioGroup
          orientation="horizontal"
          className="justify-center max-narrow:justify-start"
          color={color.key}
          defaultValue={choices[1]?.value}
          aria-label={`${projectStory.access.label}, ${color.name}`}>
          {choices.map((choice) => (
            <RadioGroupItem
              key={choice.value}
              value={choice.value}
              aria-label={choice.label}
            />
          ))}
        </RadioGroup>
      )}
    </ColorRowsForPart>
  );
};
