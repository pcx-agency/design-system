"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { Slider } from "@pcx-agency/design-system/components/slider";
import { useState } from "react";
import type { FormEvent } from "react";

import { projectStory } from "./project-story";
import { Section } from "./section";
import { dollars } from "./slider-data";
import { SliderReadout } from "./slider-readout";

const { budget } = projectStory;

// The budget of the project in a small form: the name and the range above the slider, one
// thumb for each end, and the button of the story that sends the form.
export const SliderInUse = function SliderInUse() {
  const [range, setRange] = useState<readonly number[]>(budget.value);
  const [saved, setSaved] = useState("");
  const [low = 0, high = 0] = range;

  const save = function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(`Saved: ${dollars(low)} to ${dollars(high)}.`);
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="A range in a form. The two ends are read out above it, and the button sends the form.">
      <form onSubmit={save} className="grid max-w-sm gap-8">
        <div className="grid gap-3">
          <SliderReadout
            name={budget.label}
            value={`${dollars(low)} to ${dollars(high)}`}
          />
          <Slider
            min={budget.least}
            max={budget.most}
            step={budget.step}
            value={range}
            onValueChange={setRange}
            aria-label={budget.label}
            accessibleNames={[budget.lowest, budget.highest]}
          />
        </div>
        <div className="flex items-center gap-5">
          <Button type="submit">{projectStory.send}</Button>
          <p className="text-small text-muted-ink" aria-live="polite">
            {saved}
          </p>
        </div>
      </form>
    </Section>
  );
};
