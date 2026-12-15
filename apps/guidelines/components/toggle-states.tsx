import { Toggle } from "@pcx.agency/design-system/components/toggle";

import { focusHeld } from "./focus-held";
import { StatesSection } from "./states-section";

type State = {
  key: string;
  name: string;
  description: string;
  code: string;
  // The classes that hold the toggle in this state, so the state shows without a pointer.
  held: string;
  isPressed: boolean;
  isDisabled: boolean;
};

const states: readonly State[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "Off and untouched, the letters stand in the ink of its color, with no fill.",
    code: 'variant="ghost"',
    held: "",
    isPressed: false,
    isDisabled: false,
  },
  {
    key: "hover",
    name: "Hover",
    description:
      "Under the pointer, a soft wash of the ink of its color stands behind the letters.",
    code: "hover:bg-(color:--toggle-ink)/quiet",
    held: "bg-(color:--toggle-ink)/quiet text-(color:--toggle-ink)",
    isPressed: false,
    isDisabled: false,
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the toggle in the focus color.",
    code: "outline-focus",
    held: focusHeld,
    isPressed: false,
    isDisabled: false,
  },
  {
    key: "pressed",
    name: "Pressed",
    description: "On. The toggle is its fill, with the letters of that fill.",
    code: "data-pressed",
    held: "",
    isPressed: true,
    isDisabled: false,
  },
  {
    key: "disabled",
    name: "Disabled",
    description: "Half as strong, and it takes no press.",
    code: "disabled",
    held: "",
    isPressed: false,
    isDisabled: true,
  },
];

// The states of the toggle, one shared row for each. Each toggle is held in its state, and it
// stays out of the way of the keyboard.
export const ToggleStates = function ToggleStates() {
  return (
    <StatesSection
      text="What the toggle shows at rest, under the pointer, from the keyboard, when it is on and when it can't be pressed."
      width="large"
      states={states}>
      {(state) => (
        <Toggle
          variant={state.key === "rest" ? "ghost" : "outline"}
          tabIndex={-1}
          defaultPressed={state.isPressed}
          disabled={state.isDisabled}
          className={`pointer-events-none ${state.held}`}>
          Show grid
        </Toggle>
      )}
    </StatesSection>
  );
};
