// What the Select pages say about the select. The classes live with the part. Every word of
// an example comes from the one story, and every number from the measures of the part.

import { selectMeasures } from "@pcx-agency/design-system/measures/select";

import { buttonSizes } from "./button-data";
import { projectStory } from "./project-story";

const { type } = projectStory;

// The sizes, with the names and notes of the button and the heights of the select.
export const selectSizes = buttonSizes.map((size) => ({
  ...size,
  height: selectMeasures.heights[size.key],
}));

// Every choice of the type, flat, so the trigger can read the label of the chosen row before
// the panel has ever opened.
export const typeItems: readonly { value: string; label: string }[] =
  type.groups.flatMap((group) => [...group.choices]);

// The choice the examples start on, and the one that can't be chosen where a row is disabled.
export const typeValue = "website";
export const typeDisabled = "online-store";

export type SelectRow = {
  key: string;
  name: string;
  description: string;
  code: string;
};

// The states a select shows, in the order of the page.
export const selectStates: readonly SelectRow[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The value stands at the start, and the chevron at the end. Without a value, the placeholder is in the muted ink.",
    code: "placeholder",
  },
  {
    key: "open",
    name: "Open",
    description:
      "Press it, or use Enter or the arrow down key. The panel opens under the trigger.",
    code: "data-popup-open",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the trigger.",
    code: "outline-focus",
  },
  {
    key: "disabled",
    name: "Disabled",
    description: "Half as strong, and it takes no press.",
    code: "disabled",
  },
  {
    key: "disabled-row",
    name: "Disabled row",
    description:
      "A row that can't be chosen stays in the list, half as strong. The keyboard skips it.",
    code: "disabled",
  },
];

export type SelectStatus = SelectRow & {
  key: "error" | "warning" | "success";
  message: string;
};

const noun = type.label.toLowerCase();

// The statuses, with the message the field draws under the control.
export const selectStatuses: readonly SelectStatus[] = [
  {
    key: "error",
    name: "Error",
    description:
      "The line turns to the error ink, from aria-invalid on the control. Inside a field, the field sets it.",
    code: "aria-invalid",
    message: `${type.placeholder}.`,
  },
  {
    key: "warning",
    name: "Warning",
    description:
      "The line turns to the warning ink, from a data-status on anything around the control.",
    code: 'data-status="warning"',
    message: `Check the ${noun}.`,
  },
  {
    key: "success",
    name: "Success",
    description:
      "The line turns to the success ink, from a data-status on anything around the control.",
    code: 'data-status="success"',
    message: `The ${noun} is saved.`,
  },
];
