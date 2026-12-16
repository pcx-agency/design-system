import {
  Progress,
  ProgressValue,
} from "@pcx.agency/design-system/components/progress";

import { ColorRowsForPart } from "./color-rows-for-part";
import { shownValue } from "./progress-data";

// Every color of the progress, one row for each, with its value above the track. All seven
// tracks are as wide as each other.
export const ProgressColors = function ProgressColors() {
  return (
    <ColorRowsForPart text="The filled part takes the ink of the color, and the empty part is a quiet line.">
      {(color) => (
        <Progress
          color={color.key}
          value={shownValue}
          aria-label={`Progress, ${color.name}`}>
          <ProgressValue className={color.onField} />
        </Progress>
      )}
    </ColorRowsForPart>
  );
};
