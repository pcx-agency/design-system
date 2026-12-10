// What the Alert dialog pages say about the alert dialog. The classes live with the part. The
// numbers come from the measures of the part, which the rules read themselves. The words of an
// example are plain words about an imaginary project.

import { projectStory, storyProjects, typeName } from "./project-story";

const { studio, coffee, clinic } = storyProjects;

const alertProject = projectStory.name.value;

// A choice that loses work but no project: the action keeps the color of the main action.
export const leaveWords = {
  trigger: "Close brief",
  title: "Leave without saving?",
  description: "Your changes to the brief since noon will be lost.",
  cancel: "Keep editing",
  action: "Leave",
  kept: "Kept editing",
  left: "Left without saving",
  name: "Unsaved changes",
  line: "Leaving would lose work, so it asks first. Nothing is deleted, so the action keeps the main color.",
  code: "AlertDialogAction",
};

// The words of a deletion: Digital Pink, and it asks first. What is lost fills one line of the
// dialog, and two on a phone.
export const deleteWords = {
  trigger: "Delete project",
  title: `Delete ${alertProject}?`,
  description: "Its pages, files and comments are deleted for good.",
  cancel: "Cancel",
  action: "Delete project",
  kept: "Kept the project",
  deleted: "Deleted the project",
  name: "Deletion",
  line: "Nothing can bring a project back, so it asks first, and the action is Digital Pink, as every action that deletes.",
  code: 'color="digital-pink"',
};

// The projects of the example in use, each with its type and the day it last changed. Each has
// a button that deletes it. The longest day keeps its month and its number on one line.
export const alertProjects: readonly { name: string; detail: string }[] = [
  { name: studio.name, detail: `${typeName(studio.type)}, changed on May 12` },
  { name: coffee.name, detail: `${typeName(coffee.type)}, changed on May 8` },
  {
    name: clinic.name,
    detail: `${typeName(clinic.type)}, changed on April\u00a030`,
  },
];

export const inUseWords = {
  heading: "Projects",
  line: ", and each one asks first before it is deleted.",
  empty: "No projects left. Restore the list to try again.",
  restore: "Restore the list",
  trigger: "Delete",
  cancel: "Cancel",
  action: "Delete project",
};

export type AlertDialogRow = {
  key: string;
  name: string;
  description: string;
  code: string;
};

// The rows of the section on an action that deletes.
export const deleteRows: readonly AlertDialogRow[] = [
  {
    key: "trigger",
    name: "Trigger",
    description:
      "A button that starts a deletion is Digital Pink in the outline look. It only asks: nothing is deleted yet.",
    code: 'color="digital-pink"',
  },
  {
    key: "cancel",
    name: "Cancel",
    description:
      "Cancel is the ghost look in the ink, so the action stands out. It stands first and takes the first focus, so Enter right after the dialog opens keeps the project.",
    code: "AlertDialogCancel",
  },
  {
    key: "action",
    name: "Action",
    description:
      "The button that deletes is the filled look in Digital Pink, last in the footer. Its letters reach AA on the fill, and on its strong fill under the pointer.",
    code: "AlertDialogAction",
  },
];

// The states of the alert dialog, each held open. Closed, it is not in the page, which the text
// of the section says.
export const alertDialogStates: readonly AlertDialogRow[] = [
  {
    key: "open",
    name: "Open",
    description:
      "It stands in the middle of the window, on the scrim, and a press outside it does nothing.",
    code: "data-open",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "The first focus lands on the cancel, the safe way out. From the keyboard, the strong line stands around it.",
    code: "outline-focus",
  },
];
