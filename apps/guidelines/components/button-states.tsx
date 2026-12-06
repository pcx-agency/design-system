import { Button } from "@pcx-agency/design-system/components/button";

import { CopyButton } from "./copy-button";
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
    held: "outline-(length:--line-strong) outline-offset-3 outline-focus",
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

// The states of the button, one row for each. Each button is held in its state, and it
// stays out of the way of the keyboard.
export const ButtonStates = function ButtonStates() {
  return (
    <Section
      id="states"
      title="States"
      text="What the button shows under the pointer, from the keyboard and when it can't be pressed.">
      <ul className="dash-between">
        {states.map((state) => (
          <li
            key={state.key}
            className="grid grid-cols-[144px_minmax(0,1fr)_auto] items-center gap-x-8 gap-y-4 py-7 first:pt-0 last:pb-0 max-narrow:grid-cols-1">
            <div className="flex" aria-hidden="true">
              <Button
                tabIndex={-1}
                disabled={state.isDisabled}
                className={`pointer-events-none ${state.held}`}>
                Save changes
              </Button>
            </div>
            <div>
              <h3 className="text-heading text-ink">{state.name}</h3>
              <p className="mt-1 text-small text-muted-ink">
                {state.description}
              </p>
            </div>
            {/* Where the code moves under the name, it lines up with it on the left. */}
            <div className="flex max-narrow:-ml-2">
              <CopyButton code={state.code} align="right" />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
