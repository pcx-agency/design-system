import { aspectRatioMeasures as measures } from "@pcx.agency/design-system/measures/aspect-ratio";

import { ratioKinds, ratioNumbers } from "./aspect-ratio-data";
import { RatioPicture } from "./aspect-ratio-specimen";
import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const facts = [
  { term: "Parts", detail: inWords(measures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "None" },
  { term: "Default", detail: ratioNumbers("wide") },
  { term: "Ratios", detail: inWords(ratioKinds.length) },
  { term: "Script", detail: "None" },
];

// The figure holds the wide ratio, live, in the middle of its guides: a picture 240 pixels wide
// that takes its height from its width, with the numbers of its ratio written on it.
export const AspectRatioOpening = function AspectRatioOpening() {
  return (
    <Opening
      title="Aspect ratio"
      lead="A box that holds its child at a ratio of width to height. The browser does the work, so the box keeps its shape at every width and nothing measures it."
      facts={facts}
      figure={
        <PartFigure caption="The wide ratio, on its guides">
          <RatioPicture kind="wide" color="deep-tech-purple" className="w-60">
            <span className="text-title numeral">{ratioNumbers("wide")}</span>
          </RatioPicture>
        </PartFigure>
      }
    />
  );
};
