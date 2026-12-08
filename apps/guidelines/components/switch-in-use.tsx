"use client";

import { Field } from "@pcx-agency/design-system/components/field";
import { Switch } from "@pcx-agency/design-system/components/switch";
import { useState } from "react";

import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { ScreenHead } from "./screen";
import { Section } from "./section";
import { settingsForSwitch as settings } from "./switch-data";

// The settings of the project, one to a row, parted by dashed lines. A switch takes hold at
// once, so the screen has no step to save it. Each switch is the control of a field that stands
// at the end of its label, so the field names it and centers it on the first line of that
// label. How many settings are on is read out beside the screen.
export const InUseForSwitch = function InUseForSwitch() {
  const [values, setValues] = useState<Record<string, boolean>>(
    Object.fromEntries(
      settings.map((setting) => [setting.value, setting.isOn]),
    ),
  );
  const count = settings.filter((setting) => values[setting.value]).length;

  return (
    <Section
      id="in-use"
      title="In use"
      text="On the settings screen of the project, each switch is named by the label of its field, and a change takes hold at once, with nothing to save."
      head={
        <Readout label="Settings on" className="mt-7">
          {count === 0
            ? "None"
            : `${inWords(count)} of ${inWords(settings.length).toLowerCase()}`}
        </Readout>
      }>
      <ScreenHead
        title="Settings"
        text={`A change to ${projectStory.name.value} takes hold the moment you make it.`}
      />
      <ul className="dash-between dash-top">
        {settings.map((setting) => (
          <li key={setting.value} className="py-4 last:pb-0">
            <Field
              label={setting.label}
              description={setting.description}
              layout="inline-end">
              <Switch
                checked={values[setting.value] ?? false}
                onCheckedChange={(isOn) =>
                  setValues({ ...values, [setting.value]: isOn })
                }
              />
            </Field>
          </li>
        ))}
      </ul>
    </Section>
  );
};
