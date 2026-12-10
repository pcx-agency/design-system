import { Button } from "@pcx-agency/design-system/components/button";
import {
  PopUp,
  PopUpTrigger,
} from "@pcx-agency/design-system/components/pop-up";

import { focusHeld } from "./focus-held";
import type { PopUpState } from "./pop-up-data";
import { popUpStates, popUpWords } from "./pop-up-data";
import { PopUpSample } from "./pop-up-sample";
import { StatesSection } from "./states-section";

// The classes that hold the trigger in a state, so it shows without a pointer: the open one is
// the wash an outline button keeps while what it opens is open.
const held: Record<PopUpState["key"], string> = {
  rest: "",
  open: "bg-(color:--button-ink)/10",
  focus: focusHeld,
  disabled: "",
};

// The states of the trigger. The rest one is live. The others are pictures of the trigger in
// its look, so they show without a press: the panel itself stands open in the figure and in
// the sides and the alignments above.
export const PopUpStates = function PopUpStates() {
  return (
    <StatesSection
      text="What the trigger shows at rest, while its panel is open, from the keyboard and when disabled. A pop-up has no statuses: it asks for nothing to be right."
      width="large"
      states={popUpStates}
      live="rest">
      {(state) => (
        <PopUp>
          <PopUpTrigger
            disabled={state.key === "disabled"}
            render={
              <Button
                variant="outline"
                color="ink"
                className={`w-full ${held[state.key]}`}
              />
            }>
            {popUpWords.trigger}
          </PopUpTrigger>
          <PopUpSample />
        </PopUp>
      )}
    </StatesSection>
  );
};
