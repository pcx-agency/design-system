import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx.agency/design-system/components/toggle-group";

import { StatesSection } from "./states-section";

type State = {
  key: string;
  name: string;
  description: string;
  code: string;
  // The classes that hold the item in this state, so the state shows without a pointer.
  held: string;
  // The items that are on.
  value: string[];
  isDisabled: boolean;
};

const states: readonly State[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "In the outline look, the letters of an item that is off stand in the ink of the color, with no fill.",
    code: "ToggleGroupItem",
    held: "",
    value: [],
    isDisabled: false,
  },
  {
    key: "hover",
    name: "Hover",
    description:
      "Under the pointer, a soft wash of the ink of the color stands behind the letters of the item.",
    code: "hover:bg-(color:--toggle-ink)/quiet",
    held: "bg-(color:--toggle-ink)/quiet text-(color:--toggle-ink)",
    value: [],
    isDisabled: false,
  },
  {
    key: "on",
    name: "On",
    description:
      "The item that is on is the fill of the color, with the letters of that fill.",
    code: "data-pressed",
    held: "",
    value: ["week"],
    isDisabled: false,
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line of the focus color stands inside the group, so the group never cuts it and it never lies over a neighbor.",
    code: "outline-focus",
    held: "z-10 outline-(length:--line-strong) outline-offset-focus-in-2 outline-focus",
    value: [],
    isDisabled: false,
  },
  {
    key: "disabled",
    name: "Disabled",
    description: "Half as strong, and no item takes a press.",
    code: "disabled",
    held: "",
    value: ["week"],
    isDisabled: true,
  },
];

// The states of the toggle group, one shared row for each. Each group is held in its state,
// with the state on its second item, and it stays out of the way of the keyboard.
export const ToggleGroupStates = function ToggleGroupStates() {
  return (
    <StatesSection
      text="What the group shows at rest, under the pointer, when an item is on, from the keyboard and when it can’t be pressed."
      width="field-small"
      states={states}>
      {(state) => (
        <ToggleGroup
          variant="outline"
          value={state.value}
          disabled={state.isDisabled}
          aria-label={`Range, ${state.name.toLowerCase()}`}
          className="pointer-events-none">
          <ToggleGroupItem value="day" tabIndex={-1}>
            Day
          </ToggleGroupItem>
          <ToggleGroupItem value="week" tabIndex={-1} className={state.held}>
            Week
          </ToggleGroupItem>
          <ToggleGroupItem value="month" tabIndex={-1}>
            Month
          </ToggleGroupItem>
        </ToggleGroup>
      )}
    </StatesSection>
  );
};
