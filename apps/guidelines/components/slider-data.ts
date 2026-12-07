// What the Slider page says about the slider. The classes themselves live with the part, in
// the design system. The colors are the ones every part takes, so they are read and never
// typed twice. The words and the numbers of the examples come from the story.

import { partColors } from "./part-colors";
import { projectStory } from "./project-story";

export const sliderColors = partColors;

// A sum of money, the way the page reads it: with a comma between the thousands.
export const dollars = function dollars(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
};

// A length of time, such as "8 weeks".
export const weeks = function weeks(count: number): string {
  return `${count} ${projectStory.length.unit}`;
};

export type SliderStatus = {
  key: "error";
  name: string;
  // How a person sets it, as code.
  code: string;
  description: string;
  message: string;
};

// A status never leans on color alone: the line, a mark and words carry it together.
export const sliderStatuses: readonly SliderStatus[] = [
  {
    key: "error",
    name: "Error",
    code: "aria-invalid",
    description:
      "The filled part and the thumb take the error color, and the empty part stays Slate, so the value still reads. A mark and words say it too, because a color is never the only sign.",
    message: "This value can't be saved yet.",
  },
];
