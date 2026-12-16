"use client";

import { Button } from "@pcx.agency/design-system/components/button";
import { Slider } from "@pcx.agency/design-system/components/slider";
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";

import { projectStory } from "./project-story";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { ScreenHead, ScreenList, ScreenFoot } from "./screen";
import { Section } from "./section";
import { dollarsRange, weeks, widestBudget, widestWeeks } from "./slider-data";
import { SliderValue } from "./slider-value";

const { budget, length } = projectStory;

type PropsForPlanRow = {
  name: string;
  // One line under the name, on what the slider sets.
  description: string;
  value: string;
  widest: string;
  // The slider, under the name and the value.
  children: ReactNode;
};

// One row of the plan: the name at the start with the value at the end of its line, a line of
// words under them, and the slider across the row. Both rows take this, so their edges line
// up. The value shares the line of the name, so on a phone the words under them keep the full
// width of the row.
const PlanRow = function PlanRow({
  name,
  description,
  value,
  widest,
  children,
}: PropsForPlanRow) {
  return (
    <li className="grid gap-5 py-6">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1">
        <h4 className="text-body text-ink">{name}</h4>
        <SliderValue value={value} widest={widest} />
        <p className="col-span-2 text-small text-pretty text-muted-ink">
          {description}
        </p>
      </div>
      {children}
    </li>
  );
};

// The plan of a project in the sample tool: how long it runs and what it may cost, a slider
// each, in rows parted by dashed lines. The button saves the plan, and what was saved last is
// read out beside it.
export const SliderInUse = function SliderInUse() {
  const [span, setSpan] = useState<number>(length.value);
  const [range, setRange] = useState<readonly number[]>(budget.value);
  const [saved, setSaved] = useState<string>(readoutWords.none);
  const [low = 0, high = 0] = range;

  const save = function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(`${weeks(span)}, ${dollarsRange(low, high)}`);
  };

  return (
    <Section
      id="in-use"
      title="In use"
      text="Two sliders set the plan of a project, each with its value at the end of its row, and the button saves the two together."
      head={
        <Readout label="Last saved" className="mt-7">
          {saved}
        </Readout>
      }>
      <form onSubmit={save}>
        <ScreenHead
          title="Project plan"
          text={`How long ${projectStory.name.value} runs, and what the client may pay for it.`}
        />
        <ScreenList>
          <PlanRow
            name={length.label}
            description="The weeks the team works on it, two at a time."
            value={weeks(span)}
            widest={widestWeeks}>
            <Slider
              value={span}
              onValueChange={setSpan}
              min={length.least}
              max={length.most}
              step={length.step}
              accessibleNames={length.label}
            />
          </PlanRow>
          <PlanRow
            name={budget.label}
            description="The lowest and the highest sum the client agreed to."
            value={dollarsRange(low, high)}
            widest={widestBudget}>
            <Slider
              value={range}
              onValueChange={setRange}
              min={budget.least}
              max={budget.most}
              step={budget.step}
              aria-label={budget.label}
              accessibleNames={[budget.lowest, budget.highest]}
            />
          </PlanRow>
        </ScreenList>
        <ScreenFoot>
          <Button type="submit">{projectStory.change.save}</Button>
        </ScreenFoot>
      </form>
    </Section>
  );
};
