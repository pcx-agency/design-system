import { Button } from "@pcx.agency/design-system/components/button";
import { Spinner } from "@pcx.agency/design-system/components/spinner";

import { focusHeld } from "./focus-held";
import { StatesSection } from "./states-section";

type State = {
  key: string;
  name: string;
  description: string;
  code: string;
  // The classes that hold the button in this state, so the state shows without a pointer.
  held: string;
  isDisabled: boolean;
  // True where the button waits for the work its press started.
  isWaiting: boolean;
};

const states: readonly State[] = [
  {
    key: "hover",
    name: "Hover",
    description: "Under the pointer, a fill moves to its next shade.",
    code: "bg-electric-blue-fill-strong",
    held: "bg-(color:--button-fill-strong)",
    isDisabled: false,
    isWaiting: false,
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the button in the focus color.",
    code: "outline-focus",
    held: focusHeld,
    isDisabled: false,
    isWaiting: false,
  },
  {
    key: "waiting",
    name: "Waiting",
    description:
      "While its work is under way, it keeps its color and the focus and takes no press. A spinner stands before its word, and the word changes.",
    code: "isWaiting",
    held: "",
    isDisabled: false,
    isWaiting: true,
  },
  {
    key: "disabled",
    name: "Disabled",
    description: "Half as strong, and it takes no press.",
    code: "disabled",
    held: "",
    isDisabled: true,
    isWaiting: false,
  },
];

// The states of the button, one shared row for each. Each button is held in its state, and it
// stays out of the way of the keyboard.
export const ButtonStates = function ButtonStates() {
  return (
    <StatesSection
      text="What the button shows under the pointer, from the keyboard, while it waits and when it can't be pressed."
      width="large"
      states={states}>
      {(state) => (
        <Button
          tabIndex={-1}
          disabled={state.isDisabled}
          isWaiting={state.isWaiting}
          className={`pointer-events-none ${state.held}`}>
          {state.isWaiting ? (
            <Spinner label="" data-icon="inline-start" />
          ) : null}
          {state.isWaiting ? "Saving" : "Save changes"}
        </Button>
      )}
    </StatesSection>
  );
};
