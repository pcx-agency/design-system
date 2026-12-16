"use client";

import { Slider } from "@pcx.agency/design-system/components/slider";
import { useState } from "react";

import { projectStory } from "./project-story";
import { dollarsRange, widestBudget } from "./slider-data";
import { SliderValue } from "./slider-value";

const { budget } = projectStory;

// The budget of the project as a range, live, with its name and its value over it, as the rules
// of the page ask.
export const SliderFigure = function SliderFigure() {
  const [range, setRange] = useState<readonly number[]>(budget.value);
  const [low = budget.least, high = budget.most] = range;
  return (
    <div className="grid w-64 gap-4 max-phone:w-52">
      <div className="grid gap-1">
        <p className="text-small font-semi-bold text-ink">{budget.label}</p>
        <SliderValue
          value={dollarsRange(low, high)}
          widest={widestBudget}
          align="start"
        />
      </div>
      <Slider
        value={range}
        onValueChange={setRange}
        min={budget.least}
        max={budget.most}
        step={budget.step}
        aria-label={budget.label}
        accessibleNames={[budget.lowest, budget.highest]}
      />
    </div>
  );
};
