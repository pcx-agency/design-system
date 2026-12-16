import { Spinner } from "@pcx.agency/design-system/components/spinner";
import { spinnerMeasures as measures } from "@pcx.agency/design-system/measures/spinner";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const { parts, size, turn } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Drawing", detail: "PCX" },
  { term: "Size", detail: `${size}px` },
  { term: "Turn", detail: `${turn}ms` },
  { term: "Reduced motion", detail: "A pulse" },
];

// The figure holds the spinner live and large, turning in the middle of its guides, so its quiet
// track, its strong arc and the round ends of its line can be seen.
export const SpinnerOpening = function SpinnerOpening() {
  return (
    <Opening
      title="Spinner"
      lead={
        <Fragment>
          A ring that turns while something is <Highlight>under way</Highlight>,
          such as a save. It takes the color of the words around it, and its
          size from a size class of the caller or from the Button it stands in.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="The spinner at 48 pixels, turning">
          <Spinner className="size-12 text-ink" />
        </PartFigure>
      }
    />
  );
};
