import { color } from "@pcx.agency/design-system/color";
import { Fragment } from "react";

import { FlatMark } from "./logo";
import { Highlight, Opening, OpeningFigure } from "./opening";
import { inWords } from "./opening-facts";

const firstStep = color.steps[0];
const lastStep = color.steps[color.steps.length - 1];

const facts = [
  { term: "Brand colors", detail: inWords(color.brands.length) },
  { term: "Neutrals", detail: color.neutral.name },
  { term: "Scales", detail: inWords(color.brands.length + 1) },
  { term: "Shades", detail: `${firstStep} to ${lastStep}` },
  { term: "Themes", detail: "Dark and light" },
  { term: "Contrast floor", detail: "WCAG AA" },
];

// The mark is as tall as the title and the lead together, so the title stands beside it.
export const ColorOpening = function ColorOpening() {
  return (
    <Opening
      title="Color"
      isTitleBeside
      lead={
        <Fragment>
          Four brand colors with <Highlight>fixed codes</Highlight> and Slate do
          every job, errors and warnings included, each with a scale of shades.
        </Fragment>
      }
      facts={facts}
      figure={
        <OpeningFigure caption="The mark, flat, in one color">
          <FlatMark />
        </OpeningFigure>
      }
    />
  );
};
