import { Toggle } from "@pcx-agency/design-system/components/toggle";

import { CopyButton } from "./copy-button";
import { Section } from "./section";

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
    key: "hover",
    name: "Hover",
    description:
      "Under the pointer, the letters take the ink of the color and a soft wash of it.",
    code: "--toggle-ink",
    held: "bg-(color:--toggle-ink)/10 text-(color:--toggle-ink)",
    isPressed: false,
    isDisabled: false,
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the toggle in the focus color.",
    code: "outline-focus",
    held: "outline-(length:--line-strong) outline-offset-3 outline-focus",
    isPressed: false,
    isDisabled: false,
  },
  {
    key: "pressed",
    name: "Pressed",
    description:
      "On. The toggle is its fill, with the letters of that fill. Base UI marks it with data-pressed.",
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

// The states of the toggle, one row for each. Each toggle is held in its state, and it
// stays out of the way of the keyboard.
export const ToggleStates = function ToggleStates() {
  return (
    <Section
      id="states"
      title="States"
      text="What the toggle shows under the pointer, from the keyboard, when it is on and when it can't be pressed.">
      <ul className="dash-between">
        {states.map((state) => (
          <li
            key={state.key}
            className="grid grid-cols-[144px_minmax(0,1fr)_auto] items-center gap-x-8 gap-y-4 py-7 first:pt-0 last:pb-0 max-narrow:grid-cols-1">
            <div className="flex" aria-hidden="true">
              <Toggle
                variant="outline"
                tabIndex={-1}
                defaultPressed={state.isPressed}
                disabled={state.isDisabled}
                className={`pointer-events-none ${state.held}`}>
                Show grid
              </Toggle>
            </div>
            <div>
              <h3 className="text-heading text-ink">{state.name}</h3>
              <p className="mt-1 text-small text-muted-ink">
                {state.description}
              </p>
            </div>
            <div className="flex max-narrow:-ml-2">
              <CopyButton code={state.code} align="right" />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
