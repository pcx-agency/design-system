"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { Label } from "@pcx-agency/design-system/components/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@pcx-agency/design-system/components/native-select";
import { useState } from "react";

import { NativeTypeChoices } from "./native-select-choices";
import { nativeSettings, typeItems } from "./native-select-data";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The ID of the select of a setting, which its label names in `for`.
const selectIdentity = function selectIdentity(label: string): string {
  return `native-in-use-${label.toLowerCase().replaceAll(" ", "-")}`;
};

// What a row reads out for a value: the name of its row in the list. Only the type has a row
// with no value, the first one, which asks for a choice.
const wordsFor = function wordsFor(
  setting: (typeof nativeSettings)[number],
  value: string,
): string {
  const rows = setting.choices ?? typeItems;
  return (
    rows.find((row) => row.value === value)?.label ??
    projectStory.type.placeholder
  );
};

// The settings of one project in the sample tool, one native select at the end of each row, as
// the reference page puts an action there. The name of each row is a `Label` whose `for` is
// the ID of its select, so a press on the name moves to the select, and the form works with no
// script. Every select is as wide as the others, so they stand in one column down the list.
export const NativeSelectInUse = function NativeSelectInUse() {
  const [change, setChange] = useState("None yet");

  return (
    <Section
      id="in-use"
      title="In use"
      text="Every row of these project settings is named by a label whose for is the ID of its select, so a press on the name moves to the select."
      head={
        <Readout label="Last change" className="mt-7">
          {change}
        </Readout>
      }>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setChange("Changes saved");
        }}>
        <ScreenHead
          title={projectStory.name.value}
          text="The settings of the project, which the whole team sees at once.">
          <Button type="submit" size="small">
            {projectStory.change.save}
          </Button>
        </ScreenHead>
        <ul className="dash-between dash-top">
          {nativeSettings.map((setting) => (
            <li
              key={setting.label}
              className="flex items-center justify-between gap-8 py-4 max-narrow:flex-col max-narrow:items-stretch max-narrow:gap-3">
              <div className="grid min-w-0 gap-1">
                <Label
                  for={selectIdentity(setting.label)}
                  className="text-body font-medium">
                  {setting.label}
                </Label>
                <p className="text-small text-pretty text-muted-ink">
                  {setting.description}
                </p>
              </div>
              <NativeSelect
                id={selectIdentity(setting.label)}
                name={selectIdentity(setting.label)}
                defaultValue={setting.value}
                className="w-56 shrink-0 max-narrow:w-full"
                onChange={(event) =>
                  setChange(
                    `${setting.label}: ${wordsFor(setting, event.target.value)}`,
                  )
                }>
                {setting.choices === undefined ? (
                  <NativeTypeChoices />
                ) : (
                  setting.choices.map((choice) => (
                    <NativeSelectOption key={choice.value} value={choice.value}>
                      {choice.label}
                    </NativeSelectOption>
                  ))
                )}
              </NativeSelect>
            </li>
          ))}
        </ul>
      </form>
    </Section>
  );
};
