"use client";

import { Field } from "@pcx.agency/design-system/components/field";
import { Slider } from "@pcx.agency/design-system/components/slider";
import { sliderMeasures } from "@pcx.agency/design-system/measures/slider";
import { useState } from "react";

import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";
import { dollarsRange, weeks, widestBudget, widestWeeks } from "./slider-data";
import { SliderValue } from "./slider-readout";

const { length, budget } = projectStory;

// The three ways of using the slider, one row each, read from the slider to its code. Every
// slider is live: the value above it follows the thumb.
export const SliderValues = function SliderValues() {
  const [single, setSingle] = useState<number>(length.value);
  const [vertical, setVertical] = useState<number>(length.value);
  const [range, setRange] = useState<readonly number[]>(budget.value);
  const [low = 0, high = 0] = range;

  return (
    <Section
      id="values"
      title="Values"
      text="One value, a range and a vertical slider. Drag a thumb, or press the arrow keys when it has the focus, and read the value as it moves.">
      <ul className="dash-between">
        <Row
          width="field-large"
          name="One value"
          description={`One thumb sets one number, in steps of ${inWords(length.step).toLowerCase()} ${length.unit}.`}
          code={`step={${length.step}}`}>
          <Field label={length.label} className="w-full">
            <div className="grid gap-3">
              <SliderValue
                value={weeks(single)}
                widest={widestWeeks}
                align="start"
              />
              <Slider
                value={single}
                onValueChange={setSingle}
                min={length.least}
                max={length.most}
                step={length.step}
                accessibleNames={length.label}
              />
            </div>
          </Field>
        </Row>
        <Row
          width="field-large"
          name="Range"
          description="A list of two values gives two thumbs, each with its own name for a screen reader. The group has a name too."
          code={`aria-label="${budget.label}"`}>
          <Field label={budget.label} className="w-full">
            <div className="grid gap-3">
              <SliderValue
                value={dollarsRange(low, high)}
                widest={widestBudget}
                align="start"
              />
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
          </Field>
        </Row>
        <Row
          width="field-large"
          name="Vertical"
          description="It is the same part, set vertical. Its box sets the height, and the value grows upward."
          code='orientation="vertical"'>
          <Field label={length.label} className="w-full">
            <div className="flex w-full items-stretch gap-6">
              <div
                style={{ height: sliderMeasures.minimumHeight }}
                className="shrink-0">
                <Slider
                  orientation="vertical"
                  value={vertical}
                  onValueChange={setVertical}
                  min={length.least}
                  max={length.most}
                  step={length.step}
                  accessibleNames={length.label}
                />
              </div>
              {/* The value keeps the room of the widest one, so the slider beside it never
                  moves as the thumb moves. */}
              <div className="grid content-start justify-items-start gap-1">
                <SliderValue
                  value={weeks(vertical)}
                  widest={widestWeeks}
                  align="start"
                />
              </div>
            </div>
          </Field>
        </Row>
      </ul>
    </Section>
  );
};
