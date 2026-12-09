// What the Command pages say about the command. The classes live with the part, and every
// number comes from its measures. The words are the words of an example project. An action
// runs a function, which a page on the server can't hand to the browser, so this file holds
// the words of each action, and the piece that shows a command turns them into actions.

import type {
  ActionForCommand,
  ActionGroupForCommand,
} from "@pcx-agency/design-system/components/command";
import {
  IconExport,
  IconInvite,
  IconNewPage,
  IconSettings,
  IconShare,
} from "@pcx-agency/design-system/components/icons";

import { ownerName, editorName, nextEditorName } from "./project-people";
import { projectStory, storyProjects, typeName } from "./project-story";

const { studio, coffee, clinic, travel } = storyProjects;

// The words of one action: everything of an action but what it runs.
export type WordsForAction = Omit<ActionForCommand, "run">;

// The words of a group of actions.
export type WordsForActionGroup = {
  label: string;
  items: readonly WordsForAction[];
};

// The actions of a list of words, each of which hands its label to `onRun` when it runs.
export const actionsFrom = function actionsFrom(
  words: readonly WordsForAction[],
  onRun: (label: string) => void,
): ActionForCommand[] {
  return words.map((action) => ({
    ...action,
    run: () => onRun(action.label),
  }));
};

// The groups of a list of words, the same way. The label an action hands on starts with the
// label of its group, such as "Go to", so a read-out says what the action did.
export const groupsFrom = function groupsFrom(
  groups: readonly WordsForActionGroup[],
  onRun: (label: string) => void,
): ActionGroupForCommand[] {
  return groups.map((group) => ({
    label: group.label,
    items: actionsFrom(group.items, (label) =>
      onRun(`${group.label}: ${label}`),
    ),
  }));
};

// The words of the search, its name for a screen reader and what it holds before a person types.
export const wordsInSearch = {
  label: "Search actions",
  // The name of the list of actions, for a screen reader.
  list: "Actions of the project",
  placeholder: "Search actions",
  // The words that say nothing matches, in the place of the rows.
  empty: "No action of the project matches those words.",
  // Words that match no action, for the picture of the state.
  unmatched: "Invoice",
  // Words that match one action, for the picture of the highlighted row.
  matched: "share",
} as const;

// The actions of the project of the story, as the states show them, plain.
const pageAdded = { id: "add-page", label: "Add a page", keywords: ["draft"] };
const sharePreview = {
  id: "share-preview",
  label: "Share the preview",
  keywords: ["link", "client"],
};
const filesExported = {
  id: "export-files",
  label: "Export the files",
  keywords: ["download"],
};

export const projectActions: readonly WordsForAction[] = [
  pageAdded,
  sharePreview,
  filesExported,
];

// The mark of each action that has one, which says the action at one look.
const marks = {
  "add-page": IconNewPage,
  "share-preview": IconShare,
  "export-files": IconExport,
  "invite-team": IconInvite,
  "open-settings": IconSettings,
} as const;

// The same actions with the mark of each at the start of its row.
const marked = function marked(
  words: readonly WordsForAction[],
): WordsForAction[] {
  return words.map((action) => ({
    ...action,
    icon: marks[action.id as keyof typeof marks],
  }));
};

// The actions of the project with their marks, as the figure shows them.
export const projectActionsMarked = marked(projectActions);

// Actions with a mark, and the keys of the last one at its end, for the row of the marks.
export const actionsMarked = marked([
  pageAdded,
  sharePreview,
  {
    id: "open-settings",
    label: "Open the settings",
    shortcut: "⌘,",
    shortcutNamed: "Meta+,",
  },
]);

// Two of those actions and one that can't run now, for the row that is half as strong.
export const actionsOneDisabled: readonly WordsForAction[] = [
  pageAdded,
  sharePreview,
  { id: "archive-project", label: "Archive project", isDisabled: true },
];

// Actions with the keys that run them elsewhere in the tool.
export const actionsKeyed: readonly WordsForAction[] = [
  {
    id: "open-project",
    label: "Open project",
    shortcut: "⌘O",
    shortcutNamed: "Meta+O",
  },
  {
    id: "duplicate-project",
    label: "Duplicate project",
    shortcut: "⌘D",
    shortcutNamed: "Meta+D",
  },
  {
    id: "open-settings",
    label: "Open the settings",
    shortcut: "⌘,",
    shortcutNamed: "Meta+,",
  },
];

// Two groups, to make a new thing or to go to a project, with a line between them.
export const actionsInGroups: readonly WordsForActionGroup[] = [
  {
    label: "Create",
    items: [
      { id: "new-project", label: "New project" },
      { id: "new-page", label: "New page" },
    ],
  },
  {
    label: "Go to",
    items: [
      {
        id: "go-studio",
        label: studio.name,
        keywords: [typeName(studio.type)],
      },
      {
        id: "go-coffee",
        label: coffee.name,
        keywords: [typeName(coffee.type)],
      },
    ],
  },
];

// The words of the dialog, which a button and a key open.
export const dialogWords = {
  title: "Search actions",
  description: `Find an action of ${projectStory.name.value} by its name, then press Enter to run it.`,
  button: "Search actions",
  // The keys that open it, as a screen reader names them: Control or Command with K.
  keysNamed: "Control+K Meta+K",
  line: "Press Control K, or Command K on a Mac, to open it from anywhere on this page.",
  readout: "Last action",
} as const;

// The actions of the dialog: the work a person does on the project of the story.
// Each row has its mark.
export const dialogActions: readonly WordsForAction[] = marked([
  ...projectActions,
  {
    id: "invite-team",
    label: "Invite to the team",
    keywords: ["person", "people"],
  },
  { id: "open-settings", label: "Open the settings", keywords: ["options"] },
]);

export type ContentForCommand = {
  key: "groups" | "icons" | "keys" | "disabled";
  name: string;
  description: string;
  code: string;
};

// What a command holds beyond plain rows, in the order of the page. Each is live.
export const contentsForCommand: readonly ContentForCommand[] = [
  {
    key: "groups",
    name: "Groups",
    description:
      "Actions that belong together stand under a label, and a line parts two groups. A group with no match leaves the list, and its line goes with it.",
    code: "GroupForCommand",
  },
  {
    key: "icons",
    name: "Icons",
    description:
      "A mark at the start of each row says its action at one look, and the words of all rows start on one line. Keys may still close the row.",
    code: "icon",
  },
  {
    key: "keys",
    name: "Shortcuts",
    description:
      "A row may show the keys that run its action elsewhere in the tool, at its end. The command only shows them, and the row names them for a screen reader.",
    code: "ShortcutForCommand",
  },
  {
    key: "disabled",
    name: "Disabled row",
    description:
      "An action that can't run now stays in the list, half as strong, so a person still finds it. A press or Enter on its row does nothing.",
    code: "isDisabled",
  },
];

export type StateForCommand = {
  key: "rest" | "highlight" | "empty" | "disabled";
  name: string;
  description: string;
  code: string;
};

// The states of the command, in the order of the page.
export const statesForCommand: readonly StateForCommand[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The search is empty and every action stands in the list, in the order the tool gave them. Type here to filter the rows.",
    code: "Command",
  },
  {
    key: "highlight",
    name: "Highlighted row",
    description:
      "The first row that matches takes a wash of the ink, and Enter runs it. The pointer and the arrow keys move that one highlight.",
    code: "data-highlighted",
  },
  {
    key: "empty",
    name: "Nothing found",
    description:
      "When no action matches, the list gives its room to a sentence that says so, and a screen reader hears that sentence at once.",
    code: "EmptyForCommand",
  },
  {
    key: "disabled",
    name: "Disabled row",
    description:
      "A row that can't run now is half as strong and takes no press. The arrow keys still reach it, so it is never hidden.",
    code: "data-disabled",
  },
];

// The words of the tool in use: the projects of the team, and one search for all of them.
export const inUseWords = {
  title: "Projects",
  line: "One search reaches every project of the team, a new project and the settings.",
  button: "Search",
  placeholder: "Search projects and actions",
  empty: "No project or action of the team matches those words.",
  readout: "Last action",
} as const;

// The projects of the list in use, with who leads each and when it is due.
export const projectRows = [
  { name: studio.name, detail: `${ownerName}, due ${studio.due}` },
  { name: coffee.name, detail: `${editorName}, due ${coffee.due}` },
  { name: clinic.name, detail: `${nextEditorName}, due ${clinic.due}` },
  { name: travel.name, detail: `${editorName}, due ${travel.due}` },
] as const;

// The actions of the tool: go to a project, start one, or open the settings. A project is
// also found by its type.
export const actionsInTool: readonly WordsForActionGroup[] = [
  {
    label: "Go to",
    items: [studio, coffee, clinic, travel].map((project) => ({
      id: `go-${project.type}`,
      label: project.name,
      keywords: [typeName(project.type)],
    })),
  },
  {
    label: "Create",
    items: [
      { id: "new-project", label: "New project", keywords: ["start"] },
      { id: "new-page", label: "New page", keywords: ["draft"] },
    ],
  },
  {
    label: "Settings",
    items: [
      { id: "open-settings", label: "Open the settings" },
      { id: "team-settings", label: "Team members", keywords: ["people"] },
    ],
  },
];
