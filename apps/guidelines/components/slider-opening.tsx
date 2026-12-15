import { Slider } from "@pcx.agency/design-system/components/slider";
import { sliderMeasures } from "@pcx.agency/design-system/measures/slider";

import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { projectStory } from "./project-story";
import { sliderColors } from "./slider-data";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(sliderColors.length) },
  { term: "Track", detail: `${sliderMeasures.track.thickness}px` },
  { term: "Thumb", detail: `${sliderMeasures.thumb}px` },
  { term: "Touch", detail: `${sliderMeasures.touch}px` },
];

export const SliderOpening = function SliderOpening() {
  return (
    <Opening
      title="Slider"
      lead="A number, or a range of numbers, chosen by dragging a thumb along a line. The filled part shows how far the value reaches."
      facts={facts}
      figure={
        <PartFigure caption="The slider on its guides">
          <div className="w-64 max-phone:w-52">
            <Slider
              defaultValue={projectStory.budget.value}
              min={projectStory.budget.least}
              max={projectStory.budget.most}
              step={projectStory.budget.step}
              aria-label={projectStory.budget.label}
              accessibleNames={[
                projectStory.budget.lowest,
                projectStory.budget.highest,
              ]}
            />
          </div>
        </PartFigure>
      }
    />
  );
};
