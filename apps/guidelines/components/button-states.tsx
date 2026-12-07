import { Button } from "@pcx-agency/design-system/components/button";

import { focusHeld } from "./focus-held";
import { Row } from "./row";
import { Section } from "./section";

type State = {
  key: string;
  name: string;
  description: string;
  code: string;
  // The classes that hold the button in this state, so the state shows without a pointer.
  held: string;
  isDisabled: boolean;
};

const states: readonly State[] = [
  {
    key: "hover",
    name: "Hover",
    description: "Under the pointer, a fill moves to its next shade.",
    code: "electric-blue-fill-strong",
    held: "bg-(color:--button-fill-strong)",
    isDisabled: false,
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the button in the focus color.",
    code: "outline-focus",
    held: focusHeld,
    isDisabled: false,
  },
  {
    key: "disabled",
    name: "Disabled",
    description: "Half as strong, and it takes no press.",
    code: "disabled",
    held: "",
    isDisabled: true,
  },
];

// The states of the button, one shared row for each. Each button is held in its state, and it
// stays out of the way of the keyboard.
export const ButtonStates = function ButtonStates() {
  return (
    <Section
      id="states"
      title="States"
      text="What the button shows under the pointer, from the keyboard and when it can't be pressed.">
      <ul className="dash-between">
        {states.map((state) => (
          <Row
            key={state.key}
            width="large"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture>
            <Button
              tabIndex={-1}
              disabled={state.isDisabled}
              className={`pointer-events-none ${state.held}`}>
              Save changes
            </Button>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
