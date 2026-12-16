// What the Field page says about the field. The words of every example come from the one
// story of the form parts, and the measures from the part.

import type { LayoutForField } from "@pcx.agency/design-system/components/field";
import type { StatusKey } from "@pcx.agency/design-system/components/status-marks";

import { projectStory } from "./project-story";

const { name } = projectStory;

// The four parts of a field, as the anatomy names them, and the prop that gives each one.
export const anatomyPartsForField = [
  { key: "label", name: "Label", code: "label" },
  { key: "control", name: "Control", code: "children" },
  { key: "description", name: "Description", code: "description" },
  { key: "message", name: "Message", code: "message" },
] as const;

export type StatusForField = {
  key: StatusKey | "description";
  name: string;
  code: string;
  description: string;
  value: string;
  message: string;
};

// The controls a field frames on this page, each with a page of its own.
export const controlsInField = [
  "Input",
  "Multi-line input",
  "Select",
  "Native select",
  "Slider",
  "Check box",
  "Radio group",
  "Switch",
] as const;

// The project name in each status. The name of another project of the team is taken, and the
// name of the project of the story is its own.
export const statusesForField: readonly StatusForField[] = [
  {
    key: "error",
    name: "Error",
    code: 'status="error"',
    description:
      "The field turns invalid: the control takes aria-invalid, and a screen reader reads the message with it.",
    value: "",
    message: "Enter a name for the project.",
  },
  {
    key: "warning",
    name: "Warning",
    code: 'status="warning"',
    description:
      "The line turns to the ink of a warning, and the message describes the control.",
    value: name.taken,
    message: "Another project of the team has this name.",
  },
  {
    key: "success",
    name: "Success",
    code: 'status="success"',
    description:
      "The line turns to the ink of a success, and the message tells the person that the answer works.",
    value: name.value,
    message: "No other project of the team has this name.",
  },
  {
    key: "description",
    name: "Description only",
    code: "description",
    description:
      "With no status set, the field shows only its description. When a check of the browser fails, it takes the look of an error by itself.",
    value: "",
    message: "",
  },
];

export const layoutsForField: readonly {
  key: LayoutForField;
  name: string;
  description: string;
}[] = [
  {
    key: "stacked",
    name: "Stacked",
    description:
      "The default, for a field a person types or picks in. The label stands over the control, and the description and the message under it,",
  },
  {
    key: "inline",
    name: "Inline",
    description:
      "For a check box or a radio. The control stands at the start, centered on the first line of the label,",
  },
  {
    key: "inline-end",
    name: "Inline end",
    description:
      "For a switch in a row of settings. The control stands at the end of the row, across from its label,",
  },
];
