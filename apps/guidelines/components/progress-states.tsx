import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@pcx.agency/design-system/components/progress";

import { progressStates, uploads } from "./progress-data";
import { StatesSection } from "./states-section";

// The two states of a progress, one row each: under way and complete. An unknown end has its own
// section. Each is a picture, so none takes the keyboard. Base UI marks the bar with the code at
// the end of the row.
export const ProgressStates = function ProgressStates() {
  return (
    <StatesSection
      text="A progress is under way or complete; an unknown end has its own section above. Each one reads in words, so no state leans on its color or on its length alone."
      width="field-large"
      states={progressStates}>
      {(state) => (
        <Progress value={state.value}>
          <ProgressLabel>{uploads[0]?.name}</ProgressLabel>
          <ProgressValue />
        </Progress>
      )}
    </StatesSection>
  );
};
