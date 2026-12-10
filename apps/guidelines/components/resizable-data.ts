// What the Resizable pages say about the resizable. The classes live with the part, and every
// number comes from its measures. The words are the words of the sample project.

import { inWords } from "./opening-facts";
import {
  pagesIn,
  projectStates,
  projectStory,
  storyCounts,
  storyProjects,
  typeName,
} from "./project-story";

const { studio, coffee, clinic, travel } = storyProjects;

// One panel of an example: the id the package keys its sizes by, the name it shows, and its
// first size as a share of the group. Ids are unique across the page, because a panel writes
// its id into the page and a button names the panel it opens.
export type ExamplePanel = {
  id: string;
  name: string;
  size: number;
};

// The panels of the figure, and the name of the handle between them.
export const figurePanels: readonly ExamplePanel[] = [
  { id: "figure-pages", name: "Pages", size: 40 },
  { id: "figure-layout", name: "Layout", size: 60 },
];
export const figureLabel = "Resize pages";

// The two directions of a group, each with its panels and the names of the handles between
// them. A name is "Resize" and the name of the panel before the handle.
export type ExampleDirection = {
  key: "side" | "stacked";
  name: string;
  description: string;
  code: string;
  panels: readonly ExamplePanel[];
  labels: readonly string[];
};

export const exampleDirections: readonly ExampleDirection[] = [
  {
    key: "side",
    name: "Side by side",
    description:
      "Panels stand in a row, and the line between two of them is vertical. The left and right arrow keys move it. Below the tablet width this example stands stacked, so every panel keeps room to read.",
    code: 'orientation="horizontal"',
    panels: [
      { id: "side-pages", name: "Pages", size: 30 },
      { id: "side-layout", name: "Layout", size: 40 },
      { id: "side-notes", name: "Notes", size: 30 },
    ],
    labels: ["Resize pages", "Resize layout"],
  },
  {
    key: "stacked",
    name: "Stacked",
    description:
      "Panels stand in a column, and the line between two of them lies flat. The up and down arrow keys move it. The group needs a height of its own, because the panels share that height between them.",
    code: 'orientation="vertical"',
    panels: [
      { id: "stacked-preview", name: "Preview", size: 50 },
      { id: "stacked-comments", name: "Comments", size: 50 },
    ],
    labels: ["Resize preview"],
  },
];

// The two ways a panel is held to its limits, with the panels of each example.
export type ExampleLimit = {
  key: "range" | "collapse";
  name: string;
  description: string;
  code: string;
  panels: readonly [ExamplePanel, ExamplePanel];
  label: string;
};

export const exampleLimits: readonly [ExampleLimit, ExampleLimit] = [
  {
    key: "range",
    name: "Smallest and greatest",
    description:
      "A panel can't be dragged under its smallest size or over its greatest. The line stops there, and the arrow keys stop there too. A string with a percent sign is a share of the group, and a number is pixels.",
    code: 'minSize="20%" maxSize="70%"',
    panels: [
      { id: "range-projects", name: "Projects", size: 30 },
      { id: "range-details", name: "Details", size: 70 },
    ],
    label: "Resize projects",
  },
  {
    key: "collapse",
    name: "Collapses",
    description:
      "A panel that collapses shrinks to nothing when it is dragged under its smallest size, and opens again from the line. The button does the same for a person who can't drag, and so does the key Enter on the line.",
    code: "collapsible",
    panels: [
      { id: "collapse-pages", name: "Pages", size: 30 },
      { id: "collapse-layout", name: "Layout", size: 70 },
    ],
    label: "Resize pages",
  },
];

// The words of the button that collapses the panel, by whether the panel is collapsed.
export const collapseWords = {
  hide: "Hide pages",
  show: "Show pages",
} as const;

// The label of a read-out of the sizes the last move left.
export const sizesLabel = "Last sizes";

export type ExampleState = {
  key: "rest" | "hover" | "dragged" | "focus" | "disabled";
  name: string;
  description: string;
  code: string;
};

// The states of the line, in the order of the page.
export const exampleStates: readonly ExampleState[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The line is a hairline in the quiet line, with the grip in the middle. Drag it, or focus it and press an arrow key, to move it.",
    code: 'data-separator="inactive"',
  },
  {
    key: "hover",
    name: "Hover",
    description:
      "Under the pointer the grip turns Electric Blue and grows a little, and the line stays a quiet hairline inside the frame.",
    code: 'data-separator="hover"',
  },
  {
    key: "dragged",
    name: "Dragged",
    description:
      "While it is dragged the grip keeps that blue and moves with the pointer, and the shares of the two panels follow it until the pointer is let go.",
    code: 'data-separator="active"',
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard the grip turns blue, and the strong outline of the button stands around it as a small, clear shape.",
    code: 'data-separator="focus"',
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "A line that can't be used is half as strong and takes no press, and the panels beside it keep the sizes they have.",
    code: "disabled",
  },
];

// The panels of a picture of a state.
export const statePanels: readonly ExamplePanel[] = [
  { id: "state-pages", name: "Pages", size: 40 },
  { id: "state-layout", name: "Layout", size: 60 },
];

// The shares of the two panels in the picture of a drag: the line has moved from where it
// rests in the other rows, which is what a drag shows beside the blue of a hover.
export const sharesInDrag = [56, 44] as const;

// The projects of the list in use: the name and the due day come from the story, with who leads
// the project, one line on how it stands, and the ids of the two panels.
export type ProjectEntry = {
  name: string;
  due: string;
  type: string;
  lead: string;
  line: string;
};

export const projectEntries: readonly ProjectEntry[] = [
  {
    name: studio.name,
    due: studio.due,
    type: typeName(studio.type),
    lead: studio.lead,
    line: `${pagesIn(projectStates.review)
      .map((page) => page.name)
      .join(
        " and ",
      )} are in review, and the other ${inWords(pagesIn(projectStates.draft).length).toLowerCase()} pages are drafts.`,
  },
  {
    name: coffee.name,
    due: coffee.due,
    type: typeName(coffee.type),
    lead: coffee.lead,
    line: "The product pages are written, and the checkout is the next piece of work.",
  },
  {
    name: clinic.name,
    due: clinic.due,
    type: typeName(clinic.type),
    lead: clinic.lead,
    line: "The booking form works, and the reminder messages are being written now.",
  },
  {
    name: travel.name,
    due: travel.due,
    type: typeName(travel.type),
    lead: travel.lead,
    line: "The first two entries read well on a phone, and the map comes after them.",
  },
];

export const inUseWords = {
  title: "Projects",
  line: `The ${inWords(projectEntries.length).toLowerCase()} projects due first, of the ${storyCounts.projects.words} your team runs. Drag the line to give the list or the facts more room.`,
  action: "New project",
  list: { id: "use-projects", name: "Projects", size: 40 },
  facts: { id: "use-facts", name: "Facts", size: 60 },
  label: "Resize projects",
  team: projectStory.team.people,
} as const;
