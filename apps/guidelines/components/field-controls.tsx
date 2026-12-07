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

// The controls the layouts don't show, each inside a field. The field names each one, and a
// press on the label reaches it. Each control has its own page for the rest.
export const ControlsForField = function ControlsForField() {
  const [weeks, setWeeks] = useState<number>(length.value);
  return (
    <Section
      id="controls"
      title="Controls"
      text="A multi-line input, a select, the browser's own select and a slider, each in a field. An input, a check box, a radio and a switch stand in the sections around this one.">
      <div className="grid max-w-[24rem] gap-8">
        <Field label={brief.label} hint={brief.hint}>
          <MultiLineInput
            name="controls-brief"
            placeholder={brief.placeholder}
          />
        </Field>
        <Field label={type.label}>
          <SelectForType name="controls-type" />
        </Field>
        <Field label={type.label} hint="The browser's own list.">
          <NativeSelect name="controls-native-type" defaultValue="">
            <NativeSelectOption value="" disabled>
              {type.placeholder}
            </NativeSelectOption>
            {type.groups.map((group) => (
              <NativeSelectOptionGroup key={group.name} label={group.name}>
                {group.choices.map((choice) => (
                  <NativeSelectOption key={choice.value} value={choice.value}>
                    {choice.label}
                  </NativeSelectOption>
                ))}
              </NativeSelectOptionGroup>
            ))}
          </NativeSelect>
        </Field>
        <Field label={length.label} hint={`${weeks} ${length.unit}`}>
          <Slider
            name="controls-length"
            min={length.least}
            max={length.most}
            step={length.step}
            value={weeks}
            onValueChange={(next) =>
              setWeeks(Array.isArray(next) ? (next[0] ?? length.least) : next)
            }
          />
        </Field>
      </div>
    </Section>
  );
};
