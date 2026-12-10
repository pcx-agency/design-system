// What the Scroll area pages say about the scroll area. The classes live with the part, and every
// number comes from its measures. The words are the words of an example project.

import { editorName, nextEditorName, ownerName } from "./project-people";
import { projectStory, storyProjects } from "./project-story";

export const projectName = storyProjects.studio.name;

// One change to the project: what was changed, who changed it, and when.
export type ChangeForScroll = {
  name: string;
  editor: string;
  when: string;
  // What kind of change it was, for the table that scrolls both ways.
  kind: string;
  // Whether the owner has looked at the change yet, for the same table.
  review: "Reviewed" | "Waiting";
};

// The changes to the project, the newest first. The list is long enough to scroll in every
// example that holds it.
export const changesForScroll: readonly ChangeForScroll[] = [
  {
    name: "Headline on the Home page",
    editor: ownerName,
    when: "Today",
    kind: "Words",
    review: "Waiting",
  },
  {
    name: "Order of the links in the menu",
    editor: editorName,
    when: "Today",
    kind: "Links",
    review: "Waiting",
  },
  {
    name: "Team list on the About page",
    editor: nextEditorName,
    when: "Yesterday",
    kind: "Words",
    review: "Waiting",
  },
  {
    name: "Phone layout of the Work page",
    editor: ownerName,
    when: "Yesterday",
    kind: "Layout",
    review: "Waiting",
  },
  {
    name: "Fields of the contact form",
    editor: editorName,
    when: "On Monday",
    kind: "Layout",
    review: "Reviewed",
  },
  {
    name: "Page titles for search",
    editor: nextEditorName,
    when: "On Monday",
    kind: "Settings",
    review: "Reviewed",
  },
  {
    name: "Buttons in the footer",
    editor: ownerName,
    when: "Last week",
    kind: "Links",
    review: "Reviewed",
  },
  {
    name: "Descriptions of the images",
    editor: editorName,
    when: "Last week",
    kind: "Words",
    review: "Reviewed",
  },
  {
    name: "Colors of the links",
    editor: nextEditorName,
    when: "Last week",
    kind: "Layout",
    review: "Reviewed",
  },
  {
    name: "Words of the cookie notice",
    editor: ownerName,
    when: "Two weeks ago",
    kind: "Words",
    review: "Reviewed",
  },
  {
    name: "Address of the contact page",
    editor: editorName,
    when: "Two weeks ago",
    kind: "Settings",
    review: "Reviewed",
  },
  {
    name: "Checklist before the launch",
    editor: nextEditorName,
    when: "Two weeks ago",
    kind: "Settings",
    review: "Reviewed",
  },
];

// The name of each type of project, such as "Online store", by the value of its choice.
const typeNames = new Map<string, string>(
  projectStory.type.groups.flatMap((group) =>
    group.choices.map((choice) => [choice.value, choice.label] as const),
  ),
);

// One project of the team in the strip that scrolls sideways: its name, its type in words and
// the day it is due.
export type ProjectForScroll = {
  name: string;
  type: string;
  due: string;
};

// The projects of the team, the one due first at the start, for the strip that scrolls sideways.
export const projectsForScroll: readonly ProjectForScroll[] = Object.values(
  storyProjects,
).map((project) => ({
  name: project.name,
  type: typeNames.get(project.type) ?? "",
  due: project.due,
}));

// The headings of the columns of the table that scrolls both ways, in the order of its cells,
// each with its width. The widths add up to more than the widest window, so the table always
// scrolls sideways, and the edge of the window falls in the room after the words of a column,
// never through a word.
export const columnsForScroll = [
  { name: "Change", width: "w-88" },
  { name: "Kind", width: "w-24" },
  { name: "Edited by", width: "w-36" },
  { name: "When", width: "w-56" },
  { name: "Review", width: "w-32" },
] as const;

// The words of the figure and of the sections.
export const wordsForScroll = {
  figureLabel: `Changes to ${projectName}`,
  inUse: {
    title: "Changes",
    line: `Every edit to ${projectName} since the last handover, with the newest first.`,
    action: "Mark as reviewed",
  },
} as const;

export type DirectionForScroll = {
  key: "vertical" | "horizontal" | "both";
  name: string;
  description: string;
  code: string;
};

// The directions of the area, in the order of the page.
export const directionsForScroll: readonly DirectionForScroll[] = [
  {
    key: "vertical",
    name: "Vertical",
    description:
      "The default. The content scrolls up and down inside the height its caller gives the root, and a bar stands at the end edge. The height is a class on the root.",
    code: "AreaForScroll",
  },
  {
    key: "horizontal",
    name: "Horizontal",
    description:
      "The content scrolls left and right, with a bar along the bottom edge. It suits a strip that must stay on one line, such as the projects of the studio, whose words never wrap.",
    code: 'orientation="horizontal"',
  },
  {
    key: "both",
    name: "Both",
    description:
      "Both bars show where the content overflows both ways, and the corner stands where they meet. It suits a table of changes with more columns and more rows than its panel can show at once.",
    code: 'orientation="both"',
  },
];

export type StateForScroll = {
  key: "rest" | "hover" | "dragged" | "focus";
  name: string;
  description: string;
  code: string;
};

// The states of the area, in the order of the page.
export const statesForScroll: readonly StateForScroll[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The thumb is a line of Slate at the edge. This row is live, so scroll it with the wheel, with a finger or with the keyboard after pressing Tab.",
    code: "AreaForScroll",
  },
  {
    key: "hover",
    name: "Hover",
    description:
      "The thumb takes the ink while the pointer is over its bar, so a person sees what they are about to grab. The bar is wider than the thumb, so it is easy to hit.",
    code: "group-hover/bar:bg-ink",
  },
  {
    key: "dragged",
    name: "Dragged",
    description:
      "The thumb keeps the ink for as long as it is pressed, even when the pointer leaves the bar. It also takes the ink while the area scrolls, for a finger on a touch screen.",
    code: "group-active/bar:bg-ink",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "While its content overflows, the area is a stop of the keyboard. The outline of the Button stands around its frame, with its corner, and the arrow keys scroll it.",
    code: "outline-focus",
  },
];
