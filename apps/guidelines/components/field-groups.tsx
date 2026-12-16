"use client";

import { Check } from "@pcx.agency/design-system/components/check";
import { Choice, Fieldset } from "@pcx.agency/design-system/components/field";
import {
  RadioGroup,
  RadioGroupItem,
} from "@pcx.agency/design-system/components/radio-group";
import { useState } from "react";

import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Section } from "./section";

const { access, updates } = projectStory;

// A group of radios and a group of check boxes, each a fieldset whose legend names the group.
// What is chosen is read out under each group.
export const GroupsForField = function GroupsForField() {
  const [seen, setSeen] = useState<string>("team");
  const [chosen, setChosen] = useState<readonly string[]>(["comment"]);
  const names = updates.choices
    .filter((choice) => chosen.includes(choice.value))
    .map((choice) => choice.label);

  return (
    <Section
      id="groups"
      title="Groups"
      text="Choices that belong together stand in a fieldset, whose legend names the group. Each choice has a label of its own. A group of radios is the fieldset itself, so it is named once.">
      {/* Each column ends with its read-out, at the bottom of the row, so the two read-outs
          stand on one line whatever the height of the group above each. */}
      <div className="grid grid-cols-2 gap-x-14 gap-y-12 max-tablet:grid-cols-1">
        <div className="flex flex-col gap-6">
          <Fieldset
            legend={access.label}
            description={access.description}
            group={
              <RadioGroup
                name="groups-access"
                value={seen}
                onValueChange={(next) => setSeen(String(next))}
              />
            }>
            {/* The last choice shows its label alone, so the group shows a choice with a
                description beside one without. */}
            {access.choices.map((choice, index) => (
              <Choice
                key={choice.value}
                label={choice.label}
                description={
                  index < access.choices.length - 1
                    ? choice.description
                    : undefined
                }>
                <RadioGroupItem value={choice.value} />
              </Choice>
            ))}
          </Fieldset>
          <Readout label="Who can see it" className="mt-auto">
            {access.choices.find((choice) => choice.value === seen)?.label}
          </Readout>
        </div>
        <div className="flex flex-col gap-6">
          <Fieldset legend={updates.label}>
            {updates.choices.map((choice) => (
              <Choice
                key={choice.value}
                label={choice.label}
                description={choice.description || undefined}>
                <Check
                  name="groups-updates"
                  value={choice.value}
                  checked={chosen.includes(choice.value)}
                  onCheckedChange={(isOn) =>
                    setChosen(
                      isOn
                        ? [...chosen, choice.value]
                        : chosen.filter((value) => value !== choice.value),
                    )
                  }
                />
              </Choice>
            ))}
          </Fieldset>
          <Readout label="Updates chosen" className="mt-auto">
            {names.length > 0 ? names.join(", ") : readoutWords.none}
          </Readout>
        </div>
      </div>
    </Section>
  );
};
