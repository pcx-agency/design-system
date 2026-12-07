"use client";

import { Choice, Fieldset } from "@pcx-agency/design-system/components/field";
import {
  RadioGroup,
  RadioGroupItem,
} from "@pcx-agency/design-system/components/radio-group";
import { useState } from "react";

import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { Section } from "./section";

const { access } = projectStory;

// Who can see the project: one group of three circles, in a fieldset whose legend names the
// group. Each circle is a choice of the Field part, which names it with its label and centers
// it on the first line of that label. The choice is read out below.
export const RadioGroupInUse = function RadioGroupInUse() {
  const [chosen, setChosen] = useState<string>(access.choices[0].value);
  const label = access.choices.find((choice) => choice.value === chosen)?.label;

  return (
    <Section
      id="in-use"
      title="In use"
      text="One group of three circles. Each circle is a choice of the Field part, which names it and centers it on its label.">
      <form className="grid gap-6" onSubmit={(event) => event.preventDefault()}>
        <Fieldset
          legend={access.label}
          hint={access.hint}
          group={
            <RadioGroup
              name="in-use-access"
              value={chosen}
              onValueChange={(next) => setChosen(String(next))}
            />
          }>
          {access.choices.map((choice) => (
            <Choice
              key={choice.value}
              label={choice.label}
              hint={choice.hint || undefined}>
              <RadioGroupItem value={choice.value} />
            </Choice>
          ))}
        </Fieldset>
        <Readout>{label}</Readout>
      </form>
    </Section>
  );
};
