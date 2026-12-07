// What the Field page says about the field. The words of every example come from the one
// story of the form parts, and the measures from the part.

import type {
  LayoutForField,
  StatusKey,
} from "@pcx-agency/design-system/components/field";

import { projectStory } from "./project-story";

const { name, search } = projectStory;

// The four parts of a field, as the anatomy names them, and the prop that gives each one.
export const anatomyPartsForField = [
  { key: "label", name: "Label", code: "label" },
  { key: "control", name: "Control", code: "children" },
  { key: "hint", name: "Hint", code: "hint" },
  { key: "message", name: "Message", code: "message" },
] as const;

export type StatusForField = {
  key: StatusKey | "hint";
  name: string;
  code: string;
  description: string;
  value: string;
  message: string;
};

// The project name in each status. A name already in the list of projects is taken.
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
    value: search.projects[1],
    message: "A project has this name already.",
  },
  {
    key: "success",
    name: "Success",
    code: 'status="success"',
    description: "The same, in the ink of a success.",
    value: name.value,
    message: "This name is free to use.",
  },
  {
    key: "hint",
    name: "Hint only",
    code: "hint",
    description:
      "No status. When a check of the browser fails, the field takes the look of an error by itself.",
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
    description: "The default, for a field a person types or picks in.",
  },
  {
    key: "inline",
    name: "Inline",
    description:
      "The control at the start, on the first line of the label. For a check box or a radio.",
  },
  {
    key: "inline-end",
    name: "Inline end",
    description: "The control at the end of the row, for a switch.",
  },
];
