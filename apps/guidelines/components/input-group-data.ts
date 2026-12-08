// What the Input group pages say about the group. The classes themselves live with the part,
// in the design system. The words come from the story of the project.

import { editorName, nextEditorName, ownerName } from "./project-people";
import { storyProjects } from "./project-story";

const { studio, coffee, clinic, travel, recipe, city } = storyProjects;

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
  // The message under a group in a status, so the status never leans on color alone.
  message?: string;
  // What the input holds, where it differs from the address of the story.
  value?: string;
};

// The states a group shows, in the order of the page, as the input shows them.
export const inputGroupStates: readonly InputGroupRow[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "One line in Slate, the color of quiet lines, runs around the input and its add-ons together.",
    code: "--role-field-line",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "The strong line of the focus color stands around the whole group, whether the input or a button inside it has the focus.",
    code: "outline-focus",
    isHeld: true,
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "The whole group is half as strong, and the input and its buttons take no press and no focus.",
    code: "disabled",
    isDisabled: true,
  },
];

// The statuses a group shows, in the order of the page.
export const inputGroupStatuses: readonly InputGroupRow[] = [
  {
    key: "error",
    name: "Error",
    description:
      "The input takes aria-invalid, and the line of the whole group turns to the ink of an error.",
    code: "aria-invalid",
    isInvalid: true,
    message: "Use a dash in the place of the space.",
    value: "studio website",
  },
  {
    key: "warning",
    name: "Warning",
    description:
      "Any wrapper around the group takes data-status, and the line turns to the ink of a warning.",
    code: 'data-status="warning"',
    status: "warning",
    message: "Another project of the team uses this address.",
  },
  {
    key: "success",
    name: "Success",
    description:
      "The same wrapper with the other value, and the line turns to the ink of a success.",
    code: 'data-status="success"',
    status: "success",
    message: "This address is free for the project to use.",
  },
];

// The projects of the search example, with what a list of projects shows about each.
export const teamProjects = [
  {
    name: studio.name,
    lead: ownerName,
    state: "In review",
    updated: "May 14",
  },
  {
    name: coffee.name,
    lead: editorName,
    state: "In progress",
    updated: "May 12",
  },
  {
    name: clinic.name,
    lead: nextEditorName,
    state: "In progress",
    updated: "May 10",
  },
  {
    name: travel.name,
    lead: editorName,
    state: "On hold",
    updated: "April 18",
  },
  {
    name: recipe.name,
    lead: editorName,
    state: "Draft",
    updated: "April 28",
  },
  {
    name: city.name,
    lead: nextEditorName,
    state: "Draft",
    updated: "March 30",
  },
] as const;
