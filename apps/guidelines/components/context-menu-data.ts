// What the Context menu pages say about the context menu. The classes live with the part, and
// every number comes from its measures. The words are the words of an example project.

import { contextMenuMeasures } from "@pcx-agency/design-system/measures/context-menu";

import { editorName, nextEditorName, ownerName } from "./project-people";
import { projectStory, storyProjects } from "./project-story";

const { studio, coffee, clinic, travel } = storyProjects;

// The project the pages of the first list belong to.
export const projectName = projectStory.name.value;

export type ProjectPage = {
  name: string;
  // Who changed the page last, and when.
  edited: string;
};

// The pages of the project, in the list a press opens a menu on.
export const projectPages: readonly ProjectPage[] = [
  { name: "Home", edited: `Edited by ${ownerName} today` },
  { name: "About", edited: `Edited by ${editorName} yesterday` },
  { name: "Work", edited: `Edited by ${ownerName} on Monday` },
  { name: "Contact", edited: `Edited by ${nextEditorName} last week` },
];

// The rows of the menu of a page: one action each.
export const pageActions = ["Open page", "Preview page", "Duplicate page"];

// The words of the list of pages, over it.
export const pageListWords = {
  title: "Pages",
  line: `${projectName} has four pages. Right-click one, or press and hold it, for its actions.`,
  action: "New page",
} as const;

export type MenuRow = {
  name: string;
  // The keys of the row, where it has some, and their name for a screen reader.
  keys?: string;
  keysNamed?: string;
  isDisabled?: boolean;
};

// The menu of the held pictures: rows with their keys, a line, and a row that can't be used.
export const actionRows: readonly MenuRow[] = [
  { name: "Open page", keys: "⌘O", keysNamed: "Meta+O" },
  { name: "Preview page" },
  { name: "Duplicate page", keys: "⌘D", keysNamed: "Meta+D" },
];
export const actionLast: MenuRow = { name: "Archive page", isDisabled: true };

// The choices of the menu of a board: what it shows, and how close its rows stand.
export const viewChecks = ["Grid", "Rulers"] as const;
export const densities = ["Compact", "Comfortable", "Spacious"] as const;

// The rows of the inner menu of a page.
export const shareActions = ["Send by email", "Copy the link"] as const;

export type ContextMenuKind = {
  key: "actions" | "choices" | "inner";
  name: string;
  description: string;
  code: string;
};

// What a context menu holds, in the order of the page. Each is a picture of the menu held open.
export const contextMenuContents: readonly ContextMenuKind[] = [
  {
    key: "actions",
    name: "Actions",
    description:
      "Rows that do something at once, with their keys at the end. A line parts the rows that belong apart, and a row that can't be used now is half as strong and does nothing when it is pressed.",
    code: "MenuItem",
  },
  {
    key: "choices",
    name: "Choices",
    description:
      "Rows with a check turn one thing on or off, and rows with a dot choose one of several. A label names each group, and the menu stays open while a person changes them.",
    code: "MenuCheck",
  },
  {
    key: "inner",
    name: "Inner menu",
    description:
      "A row with a chevron opens a second panel at its side, for actions that belong together, such as the ways to share a page. The right arrow key opens it, and the left arrow key closes it.",
    code: "MenuInner",
  },
];

export type ContextMenuState = {
  key: "rest" | "open" | "focus";
  name: string;
  description: string;
  code: string;
};

// The states of the area, in the order of the page.
export const contextMenuStates: readonly ContextMenuState[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The area is whatever the page draws, here a row of a list. Right-click it, or press and hold it on a touch screen.",
    code: "ContextMenuTrigger",
  },
  {
    key: "open",
    name: "Open",
    description: `While its menu is open, the row keeps a wash of the ink, so a person sees what the menu acts on. A finger opens it after ${contextMenuMeasures.longPress} milliseconds.`,
    code: "data-popup-open",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "An area that takes the keyboard shows the strong line around it. Its actions then stand in a button too.",
    code: "outline-focus",
  },
];

// The projects of the list in use, with who leads each and when it is due.
export const projectRows = [
  { name: studio.name, detail: `${ownerName}, due ${studio.due}` },
  { name: coffee.name, detail: `${editorName}, due ${coffee.due}` },
  { name: clinic.name, detail: `${nextEditorName}, due ${clinic.due}` },
  { name: travel.name, detail: `${editorName}, due ${travel.due}` },
] as const;

// The rows of the menu of a project.
export const projectActions = [
  "Open project",
  "Share project",
  "Duplicate project",
] as const;
export const projectArchive = "Archive project";
