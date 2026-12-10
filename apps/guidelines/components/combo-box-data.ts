// What the Combo box page says about the combo box. The classes live with the part. Every word
// of an example comes from the one story: the choices are the projects of the team and the
// types of a project.

import { editorName, nextEditorName, ownerName } from "./project-people";
import { projectStory, storyProjects } from "./project-story";

const { studio, coffee, clinic, travel, recipe, city } = storyProjects;

export type Choice = { value: string; label: string };

// The projects of the team, one choice each, the one due first at the top.
export const projectItems: readonly Choice[] = [
  { value: "studio", label: studio.name },
  { value: "coffee", label: coffee.name },
  { value: "clinic", label: clinic.name },
  { value: "travel", label: travel.name },
  { value: "recipe", label: recipe.name },
  { value: "city", label: city.name },
];

// The choice of a project from its key, for an example that starts on one.
export const projectItem = function projectItem(value: string): Choice {
  return (
    projectItems.find((item) => item.value === value) ??
    projectItems[0] ?? {
      value,
      label: value,
    }
  );
};

// The words of the field of a project.
export const projectWords = {
  label: "Project",
  placeholder: "Choose a project",
  empty: "No project of your team matches these words.",
} as const;

export type ChoiceGroup = { value: string; items: readonly Choice[] };

// The types of a project in their two named groups, in the shape Base UI filters: a name and
// the choices under it.
export const typeGroups: readonly ChoiceGroup[] = projectStory.type.groups.map(
  (group) => ({ value: group.name, items: group.choices }),
);

// The words of the field of a type.
export const typeWords = {
  label: projectStory.type.label,
  placeholder: projectStory.type.placeholder,
  empty: "No type of project matches what you typed.",
  // Words that match no type, for the picture of nothing found.
  typed: "Desktop",
} as const;

export type GroupRow = {
  key: "groups" | "nothing";
  name: string;
  description: string;
  code: string;
};

// The two rows of the section of groups.
export const groupRows: readonly GroupRow[] = [
  {
    key: "groups",
    name: "Named groups",
    description:
      "The types of a project stand under the name of their group, with a line between the two groups.",
    code: "ComboBoxGroupLabel",
  },
  {
    key: "nothing",
    name: "Nothing found",
    description:
      "When no choice matches the words typed, the panel says so, and a screen reader hears it too.",
    code: "ComboBoxEmpty",
  },
];

// The field of several projects, and the projects it starts with.
export const manyWords = {
  label: "Projects in the weekly report",
  placeholder: "Add a project",
  description:
    "Every Friday your team gets a short report on the progress of each project chosen here.",
  empty: projectWords.empty,
  readout: "Projects chosen",
} as const;

export const manyStart: readonly Choice[] = [
  projectItem("studio"),
  projectItem("clinic"),
];

export type StateRow = {
  key: "rest" | "hover" | "focus" | "open" | "disabled";
  name: string;
  description: string;
  code: string;
};

// The states a combo box shows, in the order of the page.
export const comboBoxStates: readonly StateRow[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The placeholder waits in the muted ink, and the chevron stands at the end of the field.",
    code: "data-placeholder",
  },
  {
    key: "hover",
    name: "Hover",
    description:
      "The row under the pointer or the arrow keys takes a solid field of Electric Blue, and its words and its check turn to the letters of that field.",
    code: "data-highlighted",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the whole field, the chevron included.",
    code: "outline-focus",
  },
  {
    key: "open",
    name: "Open",
    description:
      "Typing, a press or the arrow down key opens the panel under the field, as wide as it.",
    code: "data-popup-open",
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "The field is half as strong, and it takes no press and no key at all.",
    code: "disabled",
  },
];

// The row the picture of the hover state holds under the pointer.
export const hoverValue = "coffee";

export type StatusRowWords = {
  key: "error" | "warning" | "success";
  name: string;
  description: string;
  code: string;
  message: string;
  // The key of the project the field holds, which the message speaks of.
  project?: string;
};

// The statuses, with the message the field draws under the control.
export const comboBoxStatuses: readonly StatusRowWords[] = [
  {
    key: "error",
    name: "Error",
    description:
      "The line turns to the error ink, from data-invalid, which the field sets, or from aria-invalid.",
    code: 'status="error"',
    message: "Choose the project this task belongs to before you save it.",
  },
  {
    key: "warning",
    name: "Warning",
    description:
      "The line turns to the warning ink, from the status of the field around the control.",
    code: 'status="warning"',
    message: `${clinic.name} is due on ${clinic.due}, so plan this task with care.`,
    project: "clinic",
  },
  {
    key: "success",
    name: "Success",
    description:
      "The line turns to the success ink, from the status of the field around the control.",
    code: 'status="success"',
    message: `The task now stands on the list of ${studio.name}.`,
    project: "studio",
  },
];

export type Task = {
  name: string;
  // Who does it, and when it is due.
  detail: string;
  // The key of the project it belongs to.
  project: string;
};

// The tasks of the In use block, each in the project it belongs to.
export const studioTasks: readonly Task[] = [
  {
    name: "Write the words of the work page",
    detail: `${ownerName}, due June 8`,
    project: "studio",
  },
  {
    name: "Draw the order screens",
    detail: `${editorName}, due June 20`,
    project: "coffee",
  },
  {
    name: "Test the booking form",
    detail: `${nextEditorName}, due July 14`,
    project: "clinic",
  },
  {
    name: "Plan the map of each trip",
    detail: `${editorName}, due August 2`,
    project: "travel",
  },
];
