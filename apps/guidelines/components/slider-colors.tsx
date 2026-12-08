import { Slider } from "@pcx-agency/design-system/components/slider";

import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import type { PartColor } from "./part-colors";
import { projectStory } from "./project-story";
import { Section } from "./section";
import { sliderColors } from "./slider-data";

const { length } = projectStory;

// An ink that stays the same in every theme stands on its own field, so its name and its code
// take the ink that reads on that field, in both themes. The code is a button of the ink
// role, so the role is set again for it.
const onField: Partial<Record<PartColor["key"], string>> = {
  "dark-ink": "text-dark-ink [--role-ink:var(--role-dark-ink)]",
  "light-ink": "text-light-ink [--role-ink:var(--role-light-ink)]",
};

// Every color of the slider, one row for each, in three columns: the name, the slider, and the
// code. The name and the code keep fixed widths, the code's as wide as the longest one, so all
// seven sliders are as wide as each other, start and end on one line, and fill the room
// between the two, with no hole before a short code.
export const SliderColors = function SliderColors() {
  return (
    <Section
      id="colors"
      title="Colors"
      text={`${inWords(sliderColors.length)} colors, the same as the button. The line of the thumb and the filled part take the ink of the color. The thumb holds its fill, and takes the strong fill under the pointer.`}
      isFlush>
      <ul className="flex grow flex-col" aria-label="Colors">
        {sliderColors.map((entry) => (
          <li
            key={entry.key}
            className={`grid grow grid-cols-[88px_minmax(0,1fr)_14rem] items-center gap-x-8 gap-y-3 border-line px-frame-padding py-4 not-first:border-t max-narrow:grid-cols-1 max-narrow:py-5 ${entry.field ?? ""}`}>
            <p
              className={`text-small font-semi-bold ${onField[entry.key] ?? "text-ink"}`}>
              {entry.name}
            </p>
            <Slider
              color={entry.key}
              defaultValue={length.value}
              min={length.least}
              max={length.most}
              step={length.step}
              accessibleNames={entry.nameInFull}
            />
            <div
              className={`flex justify-end max-narrow:-ml-2 max-narrow:justify-start ${onField[entry.key] ?? ""}`}>
              <CopyButton code={`color="${entry.key}"`} align="right" />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
