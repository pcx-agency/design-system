import { sliderMeasures } from "@pcx.agency/design-system/measures/slider";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { partColors } from "./part-colors";
import { SliderFigure } from "./slider-figure";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(partColors.length) },
  { term: "Track", detail: `${sliderMeasures.track.thickness}px` },
  { term: "Thumb", detail: `${sliderMeasures.thumb}px` },
  { term: "Touch", detail: `${sliderMeasures.touch}px` },
];

export const SliderOpening = function SliderOpening() {
  return (
    <Opening
      title="Slider"
      lead={
        <Fragment>
          A number, or <Highlight>a range of numbers</Highlight>, chosen by
          dragging a thumb along a line. The filled part shows how far the value
          reaches.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="A range of two thumbs">
          <SliderFigure />
        </PartFigure>
      }
    />
  );
};
