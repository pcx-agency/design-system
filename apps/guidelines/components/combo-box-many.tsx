"use client";

import {
  ComboBox,
  ComboBoxChip,
  ComboBoxChips,
  ComboBoxChipsInput,
} from "@pcx-agency/design-system/components/combo-box";
import { Field } from "@pcx-agency/design-system/components/field";
import { useState } from "react";

import { ProjectPanel } from "./combo-box-choices";
import type { Choice } from "./combo-box-data";
import { manyStart, manyWords, projectItems } from "./combo-box-data";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Section } from "./section";

// The projects a weekly report sums up, chosen in one field: a chip for each project, then the
// input that finds the next. The projects chosen are read out beside it, so the read-out says
// what a press or a key did to the chips.
export const ComboBoxMany = function ComboBoxMany() {
  const [chosen, setChosen] = useState<Choice[]>([...manyStart]);
  const names = chosen.map((item) => item.label).join(", ");

  return (
    <Section
      id="many"
      title="Many"
      text="With several choices, each one is a chip in the field, with a button that removes it. The field grows down with its chips."
      head={
        <Readout label={manyWords.readout} className="mt-7">
          {names === "" ? readoutWords.none : names}
        </Readout>
      }
      isCentered>
      <div className="w-full max-w-96">
        <Field label={manyWords.label} description={manyWords.description}>
          <ComboBox
            multiple
            items={projectItems}
            value={chosen}
            onValueChange={setChosen}>
            <ComboBoxChips>
              {chosen.map((item) => (
                <ComboBoxChip key={item.value}>{item.label}</ComboBoxChip>
              ))}
              <ComboBoxChipsInput
                placeholder={chosen.length === 0 ? manyWords.placeholder : ""}
              />
            </ComboBoxChips>
            <ProjectPanel empty={manyWords.empty} />
          </ComboBox>
        </Field>
      </div>
    </Section>
  );
};
