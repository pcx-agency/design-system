"use client";

import { Slider } from "@pcx-agency/design-system/components/slider";
import { sliderMeasures } from "@pcx-agency/design-system/measures/slider";
import { useState } from "react";

import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";
import { dollarsRange, weeks, widestBudget, widestWeeks } from "./slider-data";
import { SliderReadout, SliderValue } from "./slider-readout";

const { length, budget } = projectStory;

// The four ways of using the slider, one row each, read from the slider to its code. Every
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
      text="One value, a range, a vertical slider and a disabled one. Drag a thumb, or press the arrow keys when it has the focus, and read the value as it moves.">
      <ul className="dash-between">
        <Row
          width="field-large"
          name="One value"
          description={`One thumb sets one number, in steps of ${inWords(length.step).toLowerCase()} ${length.unit}.`}
          code={`step={${length.step}}`}>
          <div className="grid w-full gap-3">
            <SliderReadout
              name={length.label}
              value={weeks(single)}
              widest={widestWeeks}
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
        </Row>
        <Row
          width="field-large"
          name="Range"
          description="A list of two values gives two thumbs, each with its own name for a screen reader. The group has a name too."
          code={`aria-label="${budget.label}"`}>
          <div className="grid w-full gap-3">
            <SliderReadout
              name={budget.label}
              value={dollarsRange(low, high)}
              widest={widestBudget}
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
        </Row>
        <Row
          width="field-large"
          name="Vertical"
          description="It is the same part, turned upright. Its box sets the height, and the value grows upward."
          code='orientation="vertical"'>
          <div className="flex w-full items-stretch justify-center gap-6">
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
            {/* The value keeps the room of the widest one, so the slider beside it, centered
                with it, never moves as the thumb moves. */}
            <div className="grid content-start justify-items-start gap-1">
              <p className="label">{length.label}</p>
              <SliderValue
                value={weeks(vertical)}
                widest={widestWeeks}
                align="start"
              />
            </div>
          </div>
        </Row>
        <Row
          width="field-large"
          name="Disabled"
          description="At half strength, the slider takes no press and no drag."
          code="disabled">
          <div className="grid w-full gap-3">
            <SliderReadout
              name={length.label}
              value={weeks(length.value)}
              widest={widestWeeks}
            />
            <Slider
              disabled
              defaultValue={length.value}
              min={length.least}
              max={length.most}
              step={length.step}
              accessibleNames={length.label}
            />
          </div>
        </Row>
      </ul>
    </Section>
  );
};
