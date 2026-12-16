"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Check } from "@pcx.agency/design-system/components/check";
import { Choice, Fieldset } from "@pcx.agency/design-system/components/field";
import { useState } from "react";

import { updatesForCheck as updates } from "./check-data";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { ScreenHead, ScreenFoot } from "./screen";
import { Section } from "./section";

// The rows of the list, parted by dashed lines. The first row starts at the legend and the
// last one ends the screen, so neither takes room on its open side.
const row = "py-4 first:pt-0 last:pb-0";

// The notifications screen of the project: the updates a person gets by email, in a fieldset
// whose legend names the group. The box on top is on when every update is, is indeterminate
// while only some are, and sets all of them when pressed. The updates stand under its label,
// as far in as the box and its gap. Each box is a choice of the Field part, which names it with
// its label and centers it on the first line of that label. The count is read out beside.
export const InUseForCheck = function InUseForCheck() {
  const [chosen, setChosen] = useState<readonly string[]>([
    updates.choices[0]?.value ?? "",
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
  const count =
    chosen.length === 0
      ? "None"
      : `${inWords(chosen.length)} of ${inWords(updates.choices.length).toLowerCase()}`;

  return (
    <Section
      id="in-use"
      title="In use"
      text="On the notifications screen of the project, the box on top is indeterminate while only some of the updates under it are on, and a press on it sets them all."
      head={
        <Readout label="Updates by email" className="mt-7">
          {count}
        </Readout>
      }>
      <form className="grid" onSubmit={(event) => event.preventDefault()}>
        <ScreenHead
          title="Notifications"
          text={`Choose the updates on ${projectStory.name.value} that reach you at ${projectStory.contact.value}.`}
        />
        <div className="dash-top pt-6">
          <Fieldset legend={updates.label}>
            <ul className="dash-between">
              <li className={row}>
                <Choice
                  label={updates.all.label}
                  description={updates.all.description}>
                  <Check
                    name="in-use-updates-all"
                    checked={all}
                    indeterminate={some}
                    onCheckedChange={changeAll}
                  />
                </Choice>
              </li>
              {updates.choices.map((choice) => (
                <li key={choice.value} className={`${row} pl-8`}>
                  <Choice label={choice.label} description={choice.description}>
                    <Check
                      name="in-use-updates"
                      value={choice.value}
                      checked={chosen.includes(choice.value)}
                      onCheckedChange={(isOn) => change(choice.value, isOn)}
                    />
                  </Choice>
                </li>
              ))}
            </ul>
          </Fieldset>
        </div>
        <ScreenFoot className="mt-6">
          <Button type="submit">{projectStory.change.save}</Button>
        </ScreenFoot>
      </form>
    </Section>
  );
};
