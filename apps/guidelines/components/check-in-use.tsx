"use client";

import { Check } from "@pcx-agency/design-system/components/check";
import { Choice, Fieldset } from "@pcx-agency/design-system/components/field";
import { useState } from "react";

import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { Section } from "./section";

const { updates } = projectStory;

// The updates a person asks for by email, in a fieldset whose legend names the group. The box
// on top is on when every choice is, is indeterminate while only some are, and sets all of them
// when pressed. Each box is a choice of the Field part, which names it with its label and
// centers it on the first line of that label. What is chosen is read out below.
export const InUseForCheck = function InUseForCheck() {
  const [chosen, setChosen] = useState<readonly string[]>([
    updates.choices[0].value,
  ]);
  const all = chosen.length === updates.choices.length;
  const some = chosen.length > 0 && !all;
  const change = function change(value: string, isOn: boolean) {
    setChosen(
      updates.choices
        .map((choice) => choice.value)
        .filter((name) => (name === value ? isOn : chosen.includes(name))),
    );
  };
  const changeAll = function changeAll(isOn: boolean) {
    setChosen(isOn ? updates.choices.map((choice) => choice.value) : []);
  };
  const labels = updates.choices
    .filter((choice) => chosen.includes(choice.value))
    .map((choice) => choice.label);

  return (
    <Section
      id="in-use"
      title="In use"
      text="One box over three choices. It is indeterminate while only some of them are on. Each box is a choice of the Field part, which names it and centers it on its label.">
      <form className="grid gap-6" onSubmit={(event) => event.preventDefault()}>
        <Fieldset legend={updates.label}>
          <Choice label={updates.all}>
            <Check
              name="in-use-updates-all"
              checked={all}
              indeterminate={some}
              onCheckedChange={changeAll}
            />
          </Choice>
          {/* The choices stand under the label of the box on top: its width and the gap. */}
          <div className="flex flex-col gap-3 pl-8">
            {updates.choices.map((choice) => (
              <Choice
                key={choice.value}
                label={choice.label}
                hint={choice.hint || undefined}>
                <Check
                  name="in-use-updates"
                  value={choice.value}
                  checked={chosen.includes(choice.value)}
                  onCheckedChange={(isOn) => change(choice.value, isOn)}
                />
              </Choice>
            ))}
          </div>
        </Fieldset>
        <Readout>
          {labels.length > 0 ? labels.join(", ") : "Nothing chosen"}
        </Readout>
      </form>
    </Section>
  );
};
