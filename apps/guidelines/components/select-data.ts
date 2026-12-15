// What the Select pages say about the select. The classes live with the part. Every word of
// an example comes from the one story.

import { projectStory, storyProjects } from "./project-story";

const { type } = projectStory;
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

// The row of the select of many values, with the choices it starts on.
export const selectMany: SelectRow & { start: readonly string[] } = {
  key: "many",
  name: "Many values",
  description:
    "A select with multiple keeps a check on every chosen row and names them in the trigger, such as Website, Online store. The panel stays open while a person chooses.",
  code: "multiple",
  start: ["website", "online-store"],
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
      "Press it, or use Enter or the down arrow key. The panel opens under the trigger.",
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
    description:
      "The trigger is half as strong, and it takes no press and no key.",
    code: "disabled",
  },
  {
    key: "disabled-row",
    name: "Disabled row",
    description:
      "A row that can't be chosen stays in the list, half as strong. The arrow keys still reach it, and Enter does nothing on it.",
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
    message: `${type.placeholder} before you save the project.`,
  },
  {
    key: "warning",
    name: "Warning",
    description:
      "The line turns to the warning ink, from a data-status on anything around the control.",
    code: 'data-status="warning"',
    message: `Check the ${noun} with the client.`,
  },
  {
    key: "success",
    name: "Success",
    description:
      "The line turns to the success ink, from a data-status on anything around the control.",
    code: 'data-status="success"',
    message: `Your team now sees the new ${noun}.`,
  },
];

export type TypeProject = {
  name: string;
  // Who leads the project, and when it is due.
  detail: string;
  // The value of its type.
  type: string;
};

// The four projects due first, in the list of the In use block, each with the type the client
// asked for, who leads it and when it is due.
export const typeProjects: readonly TypeProject[] = Object.values(storyProjects)
  .slice(0, 4)
  .map((project) => ({
    name: project.name,
    detail: `${project.lead}, due ${project.due}`,
    type: project.type,
  }));
