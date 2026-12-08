// What the Drawer pages say about the drawer. The classes live with the part. Every number comes
// from the measures of the part, and the words of an example are plain words about an imaginary
// project.

import type { DrawerProps } from "@pcx-agency/design-system/components/drawer";

import { editorName, nextEditorName, ownerName } from "./project-people";
import { projectStory } from "./project-story";
import type { Fact } from "./screen";

// The words of the drawer of project activity, opened at each edge, with its list of changes.
export const drawerFigureWords = {
  title: "Project activity",
  description: "Each change your team made this week, and who made it.",
  close: "Close",
  all: "See all activity",
};

// The words of the drawer held open in the figure and the states: a drawer that is whole with
// a name, one sentence and two actions, so the picture leaves nothing out. Its description stays
// on one line down to a window of 392 pixels, the narrowest the figure gets beside its lead, so
// the drawer keeps one height there and its edge cuts through no line of the screen behind it.
export const drawerShareWords = {
  title: `Share ${projectStory.name.value}`,
  description: "Anyone with the link can view the project.",
  close: "Close",
  copy: "Copy link",
};

// What a drawer of project activity holds, newest first: each change, who made it and when.
export const drawerActivity: readonly {
  change: string;
  person: string;
  day: string;
}[] = [
  { change: "Pages built", person: editorName, day: "Friday" },
  { change: "Colors chosen", person: nextEditorName, day: "Thursday" },
  { change: "Layouts reviewed", person: ownerName, day: "Tuesday" },
  { change: "Page list shared", person: nextEditorName, day: "Monday" },
];

export type DrawerDirection = NonNullable<DrawerProps["swipeDirection"]>;

export type DrawerDirectionRow = {
  key: DrawerDirection;
  name: string;
  description: string;
  code: string;
};

// The four directions a swipe closes a drawer in, in the order of the page: the default first.
// The drawer stands at the edge it closes toward.
export const drawerDirections: readonly DrawerDirectionRow[] = [
  {
    key: "down",
    name: "Bottom",
    description:
      "The default drawer rises from the bottom with its handle on top, and a swipe down closes it.",
    code: 'swipeDirection="down"',
  },
  {
    key: "up",
    name: "Top",
    description:
      "It drops from the top with its handle at its foot, and a swipe up closes it.",
    code: 'swipeDirection="up"',
  },
  {
    key: "left",
    name: "Left",
    description:
      "The full height at the start of the window, with no handle. A swipe to the left closes it.",
    code: 'swipeDirection="left"',
  },
  {
    key: "right",
    name: "Right",
    description:
      "The full height at the end of the window, with no handle. A swipe to the right closes it.",
    code: 'swipeDirection="right"',
  },
];

// How the drawer closed last, in words, for each reason Base UI gives.
export const drawerReasons: Readonly<Record<string, string>> = {
  "swipe": "A swipe",
  "escape-key": "Escape",
  "outside-press": "A press on the scrim",
  "close-press": "The close button",
  "close-watcher": "The back gesture",
  "focus-out": "The focus left it",
  "trigger-press": "Its trigger",
  "imperative-action": "The example",
};

// The snap points of the example: half the height of the window, then the full height of the
// drawer. A number up to one is a share of the window. Each has a trigger of its own, which
// opens the drawer at that point, with the words of its row.
export const drawerSnapPoints: readonly {
  value: number;
  name: string;
  trigger: string;
  description: string;
  code: string;
}[] = [
  {
    value: 0.5,
    name: "Half the window",
    trigger: "Half",
    description:
      "It opens at half the window, with the first projects in view. Drag it up and it stops at its full height.",
    code: "snapPoints",
  },
  {
    value: 1,
    name: "Full height",
    trigger: "Full",
    description:
      "It opens at its full height, with every project in view. Drag it down and it stops at half before it closes.",
    code: "snapPoint",
  },
];

// The projects a person picks from in the example with snap points, the one due first at the
// top, each with its kind and the day it is due.
export const drawerProjects: readonly { name: string; detail: string }[] = [
  { name: "Studio website", detail: "Website, due June 12" },
  { name: "Coffee shop store", detail: "Online store, due July 4" },
  { name: "Clinic booking", detail: "Web application, due August 20" },
  { name: "Travel journal", detail: "iPhone application, due September 8" },
  { name: "Recipe library", detail: "Website, due October 2" },
  { name: "City guide", detail: "Android application, due November 6" },
];

// The words around the actions of the example in use.
export const drawerActionWords = {
  trigger: "Project actions",
  quiet: `Changed by ${editorName} on May 12.`,
  description: `Pick what to do with ${projectStory.name.value}. Nothing here deletes the project.`,
  cancel: projectStory.change.cancel,
};

// The facts of the project on the screen behind a held drawer.
export const drawerFacts: readonly Fact[] = [
  { term: projectStory.team.label, value: projectStory.team.people },
  { term: projectStory.contact.label, value: projectStory.contact.value },
  { term: projectStory.length.label, value: "Eight weeks" },
];

// The facts on the screen of the example in use, which has the room for one more: the kind of
// the project comes first.
export const drawerFactsInUse: readonly Fact[] = [
  {
    term: projectStory.type.label,
    value: projectStory.type.groups[0].choices[0].label,
  },
  ...drawerFacts,
];

// The words of the example with snap points.
export const drawerSnapWords = {
  title: "Open a project",
  description:
    "Your six projects, the one due first at the top. Drag up to see them all.",
  open: "Open",
  close: "Close",
  empty: "No project of your team has that name. Try a shorter part of it.",
};

// The actions of the example in use, each with what it does in a few quiet words at its end,
// so a wide drawer has a line across its width and a person knows what each one does.
export const drawerActions: readonly { name: string; hint: string }[] = [
  { name: "Export project", hint: "Pages and images, in one ZIP file" },
  { name: "Duplicate project", hint: "The same pages, without comments" },
  { name: "Copy invite link", hint: projectStory.invite.value },
  { name: "Move to archive", hint: "Off the list, never deleted" },
];

export type DrawerStateRow = {
  key: "open" | "dragged" | "focus";
  name: string;
  description: string;
  code: string;
};

// The states a drawer shows, in the order of the page. Closed, it is not in the page, which the
// text of the section says.
export const drawerStates: readonly DrawerStateRow[] = [
  {
    key: "open",
    name: "Open",
    description:
      "It stands at its edge of the window, over the scrim, and the page behind it stops scrolling.",
    code: "data-open",
  },
  {
    key: "dragged",
    name: "Dragged",
    description:
      "Under a finger it follows with no delay. Let go past half its length, or with a fast swipe, and it closes.",
    code: "data-swiping",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "The focus moves to the drawer itself, and the next Tab reaches Close. From the keyboard, the strong line stands around it.",
    code: "outline-focus",
  },
];
