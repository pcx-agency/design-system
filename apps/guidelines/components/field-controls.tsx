"use client";

import { Field } from "@pcx-agency/design-system/components/field";
import { MultiLineInput } from "@pcx-agency/design-system/components/multi-line-input";
import {
  NativeSelect,
  NativeSelectOption,
  NativeSelectOptionGroup,
} from "@pcx-agency/design-system/components/native-select";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@pcx-agency/design-system/components/select";
import { Slider } from "@pcx-agency/design-system/components/slider";
import { useState } from "react";

import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";

const { brief, type, length } = projectStory;
type Entry = { value: string; label: string };

// Every type of project, out of its groups.
export const typeChoices: readonly Entry[] = type.groups.flatMap(
  (group): readonly Entry[] => group.choices,
);

// The select of the project type, with its two groups. The form of In use takes it too.
type PropsForType = {
  name: string;
  required?: boolean;
  value?: string | null;
  onValueChange?: (value: string | null) => void;
};

export const SelectForType = function SelectForType(props: PropsForType) {
  return (
    <Select items={typeChoices} {...props}>
      <SelectTrigger>
        <SelectValue placeholder={type.placeholder} />
      </SelectTrigger>
      <SelectContent>
        {type.groups.map((group) => (
          <SelectGroup key={group.name}>
            <SelectGroupLabel>{group.name}</SelectGroupLabel>
            {group.choices.map((choice) => (
              <SelectItem key={choice.value} value={choice.value}>
                {choice.label}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
};

// A wrapper of `Select` carries the mark of the select, so a field around it draws a label
// that isn't a native one, as it does around the select itself.
SelectForType.nativeLabel = false;

// What a field says under the project type, in the select and in the browser's own select.
const typeDescription = "It sets the pages the team starts from.";

// The controls the layouts don't show, each inside a field, in the rows every list of the
// pages uses: the field, then its name and what it means, with the code under them. The field
// names each control, and a press on the label reaches it. Each control has its own page for
// the rest.
export const ControlsForField = function ControlsForField() {
  const [weeks, setWeeks] = useState<number>(length.value);
  return (
    <Section
      id="controls"
      title="Controls"
      text="A multi-line input, a select, the browser's own select and a slider, each in a field. An input, a check box, a radio and a switch stand in the sections around this one.">
      <ul className="dash-between">
        <Row
          width="field"
          name="Multi-line input"
          description="The field ties its label and its description to the multi-line input, which grows with the brief."
          code="<MultiLineInput />">
          <div className="w-full">
            <Field label={brief.label} description={brief.description}>
              <MultiLineInput
                name="controls-brief"
                placeholder={brief.placeholder}
              />
            </Field>
          </div>
        </Row>
        <Row
          width="field"
          name="Select"
          description="The label of the field names the button that opens the list, so a screen reader reads the two together."
          code="<Select>">
          <div className="w-full">
            <Field label={type.label} description={typeDescription}>
              <SelectForType name="controls-type" />
            </Field>
          </div>
        </Row>
        <Row
          width="field"
          name="Native select"
          description="The browser's own select takes the label like an input, and a phone opens its own list."
          code="<NativeSelect>">
          <div className="w-full">
            <Field label={type.label} description={typeDescription}>
              <NativeSelect name="controls-native-type" defaultValue="">
                <NativeSelectOption value="" disabled>
                  {type.placeholder}
                </NativeSelectOption>
                {type.groups.map((group) => (
                  <NativeSelectOptionGroup key={group.name} label={group.name}>
                    {group.choices.map((choice) => (
                      <NativeSelectOption
                        key={choice.value}
                        value={choice.value}>
                        {choice.label}
                      </NativeSelectOption>
                    ))}
                  </NativeSelectOptionGroup>
                ))}
              </NativeSelect>
            </Field>
          </div>
        </Row>
        <Row
          width="field"
          name="Slider"
          description="The description under the slider says its value, and it changes as the thumb moves."
          code="<Slider />">
          <div className="w-full">
            <Field
              label={length.label}
              description={`${weeks} ${length.unit}, from the first meeting to the launch.`}>
              <Slider
                name="controls-length"
                min={length.least}
                max={length.most}
                step={length.step}
                value={weeks}
                onValueChange={(next) =>
                  setWeeks(
                    Array.isArray(next) ? (next[0] ?? length.least) : next,
                  )
                }
              />
            </Field>
          </div>
        </Row>
      </ul>
    </Section>
  );
};
