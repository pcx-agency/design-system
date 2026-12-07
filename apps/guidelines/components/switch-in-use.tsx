"use client";

import { Label } from "@pcx-agency/design-system/components/label";
import { Switch } from "@pcx-agency/design-system/components/switch";
import { useState } from "react";

import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { Section } from "./section";

const { settings } = projectStory;

// The settings of the project. A switch takes hold at once, so there is no step to save it.
// Each switch is named by its label, and what is on is read out below.
export const InUseForSwitch = function InUseForSwitch() {
  const [values, setValues] = useState<Record<string, boolean>>({
    [settings[0].value]: true,
  });
  const labels = settings
    .filter((setting) => values[setting.value])
    .map((setting) => setting.label);

  return (
    <Section
      id="in-use"
      title="In use"
      text="Two settings. Each switch is named by its label, and a change takes hold at once.">
      <form onSubmit={(event) => event.preventDefault()}>
        <ul className="dash-between">
          {settings.map((setting) => (
            <li
              key={setting.value}
              className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
              <Switch
                id={`setting-${setting.value}`}
                checked={values[setting.value] ?? false}
                onCheckedChange={(isOn) =>
                  setValues({ ...values, [setting.value]: isOn })
                }
              />
              <Label
                for={`setting-${setting.value}`}
                className="text-heading text-ink">
                {setting.label}
              </Label>
            </li>
          ))}
        </ul>
        <Readout className="mt-4">
          {labels.length > 0 ? `On: ${labels.join(", ")}` : "Everything is off"}
        </Readout>
      </form>
    </Section>
  );
};
