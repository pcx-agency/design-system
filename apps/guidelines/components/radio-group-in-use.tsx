"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Choice, Fieldset } from "@pcx.agency/design-system/components/field";
import {
  RadioGroup,
  RadioGroupItem,
} from "@pcx.agency/design-system/components/radio-group";
import { useState } from "react";

import { projectStory } from "./project-story";
import { accessForRadioGroup as access } from "./radio-group-data";
import { Readout } from "./readout";
import { ScreenHead, ScreenFoot } from "./screen";
import { Section } from "./section";

// The rows of the group, parted by dashed lines. They are plain blocks, not a list, because
// the group itself is what a screen reader names and counts. The first row starts at the
// legend and the last one ends the screen, so neither takes room on its open side.
const row = "py-4 first:pt-0 last:pb-0";

// The sharing screen of the project: one group of three circles, in a fieldset whose legend
// names the group, one circle to a row. Each circle is a choice of the Field part, which names
// it with its label and centers it on the first line of that label. The choice is read out
// beside the screen.
export const RadioGroupInUse = function RadioGroupInUse() {
  const [chosen, setChosen] = useState<string>(access.choices[1]?.value ?? "");
  const label = access.choices.find((choice) => choice.value === chosen)?.label;

  return (
    <Section
      id="in-use"
      title="In use"
      text="The sharing screen of the project. One group of three circles, each a choice of the Field part, which names it and centers it on its label."
      head={
        <Readout label="Who can see it" className="mt-7">
          {label}
        </Readout>
      }>
      <form className="grid" onSubmit={(event) => event.preventDefault()}>
        <ScreenHead
          title="Sharing"
          text={`Choose who finds ${projectStory.name.value} and who can open its pages.`}
        />
        <div className="dash-top pt-6">
          <Fieldset
            legend={access.label}
            description={access.description}
            group={
              <RadioGroup
                name="in-use-access"
                value={chosen}
                onValueChange={(next) => setChosen(String(next))}
              />
            }>
            <div className="dash-between">
              {access.choices.map((choice) => (
                <div key={choice.value} className={row}>
                  <Choice label={choice.label} description={choice.description}>
                    <RadioGroupItem value={choice.value} />
                  </Choice>
                </div>
              ))}
            </div>
          </Fieldset>
        </div>
        <ScreenFoot className="mt-6">
          <Button type="submit">{projectStory.change.save}</Button>
        </ScreenFoot>
      </form>
    </Section>
  );
};
