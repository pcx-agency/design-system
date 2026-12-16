import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@pcx.agency/design-system/components/progress";
import { progressMeasures } from "@pcx.agency/design-system/measures/progress";
import { Fragment } from "react";

import { Highlight, Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { progressColors, shownValue, uploads } from "./progress-data";

const facts = [
  { term: "Parts", detail: inWords(progressMeasures.parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(progressColors.length) },
  { term: "Track", detail: `${progressMeasures.track.thickness}px` },
  { term: "Motion", detail: `${progressMeasures.motion}ms` },
];

export const ProgressOpening = function ProgressOpening() {
  return (
    <Opening
      title="Progress"
      lead={
        <Fragment>
          A line that shows <Highlight>how far a task has come</Highlight>, or
          that it is still under way when no one knows how far. The value stands
          above it in words.
        </Fragment>
      }
      facts={facts}
      figure={
        <PartFigure caption="A file at sixty percent">
          <div className="w-64 max-phone:w-52">
            <Progress value={shownValue}>
              <ProgressLabel>{uploads[0]?.name}</ProgressLabel>
              <ProgressValue />
            </Progress>
          </div>
        </PartFigure>
      }
    />
  );
};
