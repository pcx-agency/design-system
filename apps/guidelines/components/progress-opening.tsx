import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@pcx-agency/design-system/components/progress";
import { progressMeasures } from "@pcx-agency/design-system/measures/progress";

import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";
import { progressColors, shownValue, uploads } from "./progress-data";

const facts = [
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Colors", detail: inWords(progressColors.length) },
  { term: "Track", detail: `${progressMeasures.track.thickness}px` },
  { term: "Pieces", detail: inWords(progressMeasures.parts) },
  { term: "Motion", detail: `${progressMeasures.motion}ms` },
];

export const ProgressOpening = function ProgressOpening() {
  return (
    <Opening
      title="Progress"
      lead="A line that shows how far a task has come, or that it is still under way when no one knows how far. The value stands beside it in words."
      facts={facts}
      figure={
        <PartFigure caption="The progress on its guides">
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
