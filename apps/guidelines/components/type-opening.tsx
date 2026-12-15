import { typography } from "@pcx.agency/design-system/typography";
import { Fragment } from "react";

import { Highlight, Opening } from "./opening";
import { inWords } from "./opening-facts";
import { TypeFigure } from "./type-figure";

// The weights the system uses. The display weight points at one of them, so it isn't counted twice.
const ownWeights = typography.weights.filter((weight) => weight.alias === null);

const sizes = typography.styles.flatMap((style) => [
  style.smallest ?? style.size,
  style.size,
]);

const [sans, mono] = typography.families;

const facts = [
  { term: "Typeface", detail: sans?.stack[0] ?? "" },
  { term: "Code", detail: mono?.stack[0] ?? "" },
  { term: "Weights", detail: inWords(ownWeights.length) },
  { term: "Styles", detail: inWords(typography.styles.length) },
  {
    term: "Sizes",
    detail: `${Math.min(...sizes)} to ${Math.max(...sizes)}`,
  },
  { term: "Grid", detail: "Even pixels" },
];

// The figure sets letters on their lines, so it takes room around it, and its caption
// stands under it with room of its own rather than at the foot of the stage.
export const TypeOpening = function TypeOpening() {
  return (
    <Opening
      title="Typography"
      lead={
        <Fragment>
          {sans?.stack[0]} in {inWords(ownWeights.length).toLowerCase()} weights
          and {inWords(typography.styles.length).toLowerCase()} styles, each one
          sized in <Highlight>even pixels</Highlight>.
        </Fragment>
      }
      facts={facts}
      figure={
        <figure className="col-start-2 flex flex-col items-center justify-center gap-2 overflow-hidden border-t border-l border-line px-frame-padding py-10 max-tablet:border-l-0 max-tablet:pt-7 max-tablet:pb-9">
          <TypeFigure />
          <figcaption className="mt-4 label">
            The letters on their lines
          </figcaption>
        </figure>
      }
    />
  );
};
