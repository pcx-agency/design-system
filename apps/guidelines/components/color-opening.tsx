import { color } from "@pcx.agency/design-system/color";
import { Fragment } from "react";

import { FlatMark } from "./logo";
import { Highlight, Opening } from "./opening";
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
          Four brand colors with <Highlight>fixed codes</Highlight>, Slate for
          the neutrals, and a scale of shades for each.
        </Fragment>
      }
      facts={facts}
      figure={
        <figure className="col-start-2 flex flex-col items-center justify-center gap-2 overflow-hidden border-l border-line px-frame-padding py-10 max-tablet:border-t max-tablet:border-l-0 max-tablet:pt-7 max-tablet:pb-9">
          <FlatMark />
          <figcaption className="label">
            The mark, flat, in one color
          </figcaption>
        </figure>
      }
    />
  );
};
