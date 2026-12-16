"use client";

import { Slider } from "@pcx.agency/design-system/components/slider";
import { useState } from "react";

import { ColorRowsForPart } from "./color-rows-for-part";
import type { PartColor } from "./part-colors";
import { projectStory } from "./project-story";
import { weeks } from "./slider-data";

const { length } = projectStory;

type PropsForSliderInColor = { color: PartColor };

// One slider in its color, with its value written at its end, as the rules of the page ask.
const SliderInColor = function SliderInColor({ color }: PropsForSliderInColor) {
  const [value, setValue] = useState<number>(length.value);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_72px] items-center gap-x-4">
      <Slider
        color={color.key}
        value={value}
        onValueChange={setValue}
        min={length.least}
        max={length.most}
        step={length.step}
        accessibleNames={`${length.label}, ${color.name}`}
      />
      <span
        className={`text-end text-small tabular-nums ${color.onField ?? "text-ink"}`}>
        {weeks(value)}
      </span>
    </div>
  );
};

// Every color of the slider, one row for each. All seven are as wide as each other, and each one
// is real.
export const SliderColors = function SliderColors() {
  return (
    <ColorRowsForPart text="The line of the thumb and the filled part take the ink of the color.">
      {(color) => <SliderInColor color={color} />}
    </ColorRowsForPart>
  );
};
