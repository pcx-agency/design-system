// What the Input group pages say about the group. The classes themselves live with the part,
// in the design system, and every number comes from its measures, so none is typed twice. The
// words come from the story of the project.

import { inputGroupMeasures as measures } from "@pcx-agency/design-system/measures/input-group";

import { buttonSizes } from "./button-data";

export const inputGroupSizes = buttonSizes.map((size) => ({
  ...size,
  height: measures.heights[size.key],
  description: `A mark of ${measures.marks[size.key]} pixels, and ${measures.padding[size.key]} pixels of room at each side.`,
}));

export type InputGroupRow = {
  key: string;
  name: string;
  description: string;
  code: string;
  // The group is held in its focus look, so it shows without the keyboard.
  isHeld?: boolean;
  isDisabled?: boolean;
  isInvalid?: boolean;
  // The status an element around the group sets, for a warning or a success.
  status?: "warning" | "success";
};

// The states a group shows, in the order of the page.
export const inputGroupStates: readonly InputGroupRow[] = [
  {
    key: "focus",
    name: "Focus",
    description: "The strong line stands around the whole group.",
    code: "outline-focus",
    isHeld: true,
  },
  {
    key: "disabled",
    name: "Disabled",
    description: "Half as strong, and it takes no press.",
    code: "disabled",
    isDisabled: true,
  },
];

// The statuses a group shows, in the order of the page.
export const inputGroupStatuses: readonly InputGroupRow[] = [
  {
    key: "error",
    name: "Error",
    description: "The line takes the ink of an error from the input.",
    code: "aria-invalid",
    isInvalid: true,
  },
  {
    key: "warning",
    name: "Warning",
    description: "The line takes the ink of a warning from the element around.",
    code: 'data-status="warning"',
    status: "warning",
  },
  {
    key: "success",
    name: "Success",
    description: "The line takes the ink of a success from the element around.",
    code: 'data-status="success"',
    status: "success",
  },
];
