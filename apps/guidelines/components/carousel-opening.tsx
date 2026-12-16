import { measuresForCarousel as measures } from "@pcx.agency/design-system/measures/carousel";
import { Fragment } from "react";

import { figureLabel } from "./carousel-data";
import { ExampleForCarousel } from "./carousel-example";
import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Package", detail: "Embla" },
  { term: "Gap", detail: `${measures.gap}px` },
  { term: "Button", detail: `${measures.button}px` },
  { term: "Touch", detail: `${measures.touch}px` },
];

// The figure holds the carousel itself, live, with one project in view and its buttons under
// it. The stage is taller than most, for the picture of the slide and its words.
export const OpeningForCarousel = function OpeningForCarousel() {
  return (
    <Opening
      title="Carousel"
      lead={
        <Fragment>
          A set of slides that move <Highlight>one place at a time</Highlight>,
          with the buttons and the place under them. A drag, the arrow keys or a
          button moves it, and it never plays by itself.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The projects of a team">
          <div className="w-md max-w-full">
            <ExampleForCarousel label={figureLabel} className="w-full" />
          </div>
        </PartFigure>
      }
    />
  );
};
