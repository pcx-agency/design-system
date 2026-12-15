import { Label } from "@pcx.agency/design-system/components/label";
import {
  RadioGroup,
  RadioGroupItem,
} from "@pcx.agency/design-system/components/radio-group";

import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";

const { access } = projectStory;

// The two directions of a group: a column, the default, and a row, where the circles lie side by
// side with their labels. Each row of the section is the same group of the project of the story.
const directions = [
  {
    key: "column",
    name: "Column",
    description:
      "The circles stand one under the other, each with its label. The up and down arrow keys move the choice.",
    code: 'orientation="vertical"',
    orientation: "vertical",
  },
  {
    key: "row",
    name: "Row",
    description:
      "The circles lie side by side, each with its label, and wrap onto the next line where the room ends. The left and right arrow keys move the choice.",
    code: 'orientation="horizontal"',
    orientation: "horizontal",
  },
] as const;

export const RadioGroupDirections = function RadioGroupDirections() {
  return (
    <Section
      id="directions"
      title="Directions"
      text="A group stands in a column by default, or in a row for a few short choices.">
      <ul className="dash-between">
        {directions.map((direction) => (
          <Row
            key={direction.key}
            width="panel"
            name={direction.name}
            description={direction.description}
            code={direction.code}>
            <RadioGroup
              orientation={direction.orientation}
              defaultValue={access.choices[0].value}
              aria-label={access.label}>
              {access.choices.map((choice) => {
                const id = `radio-group-${direction.key}-${choice.value}`;
                return (
                  <span key={choice.value} className="flex items-center gap-2">
                    <RadioGroupItem id={id} value={choice.value} />
                    <Label for={id}>{choice.label}</Label>
                  </span>
                );
              })}
            </RadioGroup>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
