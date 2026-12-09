// What the Menu bar pages say about the menu bar. The classes live with the part, and every
// number comes from its measures. The words are those of the sample project: the menus of the
// tool a studio keeps its projects in. The rows are the rows of the Menu, so the Menu page and
// the Context menu page show the same parts.

import { menuBarMeasures as measures } from "@pcx-agency/design-system/measures/menu-bar";

import { editorName, nextEditorName, ownerName } from "./project-people";
import { storyProjects } from "./project-story";

const { studio, coffee, clinic, travel } = storyProjects;

export type BarRow = {
  name: string;
  // The keys of the row, where it has some, and their name for a screen reader.
  keys?: string;
  keysNamed?: string;
};

// The menu of the project: the rows a person uses most, and the row that archives it, apart.
export const fileRows: readonly BarRow[] = [
  { name: "New project", keys: "⌘N", keysNamed: "Meta+N" },
  { name: "Open project", keys: "⌘O", keysNamed: "Meta+O" },
  { name: "Save changes", keys: "⌘S", keysNamed: "Meta+S" },
];
export const fileLast: BarRow = { name: "Archive project" };

// The menu of the changes to a page: two rows, a line, and the search.
export const editRows: readonly BarRow[] = [
  { name: "Undo change", keys: "⌘Z", keysNamed: "Meta+Z" },
  { name: "Redo change", keys: "⇧⌘Z", keysNamed: "Shift+Meta+Z" },
];
export const editLast: BarRow = {
  name: "Find a page",
  keys: "⌘F",
  keysNamed: "Meta+F",
};

// The menu of where to go for answers.
export const helpRows: readonly BarRow[] = [
  { name: "Read the guide", keys: "⌘/", keysNamed: "Meta+/" },
  { name: "Contact the studio" },
];

// What a board shows, and how close its rows stand, for the menus of choices.
export const viewChecks = ["Grid", "Rulers"] as const;
export const densities = ["Compact", "Comfortable", "Spacious"] as const;

// The rows of the inner menu of the File menu.
export const innerRows = {
  first: "Open project",
  inner: "Share",
  last: "Archive project",
};
export const shareActions = ["Send by email", "Copy the link"] as const;

// The classes of a panel, as whole classes so Tailwind finds them. A panel of the bar is 192
// pixels wide, and on a phone 160, so the panel of the third trigger fits a column of 264.
export const narrowPanel = "w-48 max-phone:w-40 max-phone:min-w-0";

// The size of each picture, as whole classes. A bar is 40 pixels tall, a panel stands 8 under
// it, a row is 40, a line with its room is nine, a label is 32, and a panel adds 10 of padding
// and line. A box is as wide as what stands in it, so the bar and its open menu stand in the
// middle of their room: the panel, or the start of its trigger and the panel. The second
// trigger of a bar starts 50 pixels in, and the third just past 100. A change to the measures
// of the Menu or of the bar changes these.
export const boxes = {
  // The bar alone, as wide as the box of its File menu, so the bars of a list line up.
  bar: "h-10 w-48 max-phone:w-40",
  // The bar and the File menu: four rows, a line and 10 of padding.
  file: "h-[227px] w-48 max-phone:w-40",
  // The bar and the Edit menu: three rows and a line, under the second trigger.
  edit: "h-[187px] w-61 max-phone:w-53",
  // The bar and the Help menu: two rows, under the third trigger.
  help: "h-[138px] w-74 max-phone:w-66",
  // The bar and a menu of two checks under a label.
  checks: "h-[170px] w-48 max-phone:w-40",
  // The bar and a menu of three dots under a label, under the second trigger, which starts
  // near 60 pixels in.
  dots: "h-[210px] w-63 max-phone:w-55",
  // The bar, the File menu with three rows, and its inner panel beside it.
  inner: "h-[178px] w-[388px] max-phone:w-[292px]",
  // The figure: the bar and the File menu with its three first rows, so it stands on its
  // guides with room around it.
  figure: "h-[178px] w-48 max-phone:w-40",
} as const;

export type BarExample = {
  key: string;
  name: string;
  description: string;
  code: string;
  // The size of its picture, one of the boxes above.
  box: string;
};

// The three menus of the bar, in the order of the section. Each is a picture of the bar with
// that menu held open.
export const menuExamples: readonly BarExample[] = [
  {
    key: "file",
    name: "File",
    description:
      "The menu of the project itself. Its rows carry their keys at the end, and a line sets the row that archives the project apart from the ones a person uses all day.",
    code: "MenuBarTrigger",
    box: boxes.file,
  },
  {
    key: "edit",
    name: "Edit",
    description:
      "The menu of changes. A person who made a mistake reaches the undo here, and the line under the redo parts the changes from the search. The keys stand level at the end of every row.",
    code: "MenuShortcut",
    box: boxes.edit,
  },
  {
    key: "help",
    name: "Help",
    description:
      "A short menu holds only the rows it needs. A row without keys keeps its words at the start, so a menu never fills a gap in its rows to look like the one beside it.",
    code: "MenuBarContent",
    box: boxes.help,
  },
];

// The two rows of the choices.
export const choiceExamples: readonly BarExample[] = [
  {
    key: "checks",
    name: "Checks",
    description:
      "A row with a check turns one thing on or off. The menu stays open while a person changes it, so several rows change in one visit.",
    code: "MenuCheck",
    box: boxes.checks,
  },
  {
    key: "dots",
    name: "Dots",
    description: `Rows with a dot choose one of several. A check or a dot stands in a column of ${measures.icon} pixels at the start, so the words of every row line up.`,
    code: "MenuRadioItem",
    box: boxes.dots,
  },
];

// The two rows of the inner menu.
export const innerExamples: readonly BarExample[] = [
  {
    key: "closed",
    name: "Closed",
    description:
      "A row with a chevron at its end holds a second panel. The pointer at rest on it, or the right arrow key, opens that panel.",
    code: "MenuInnerTrigger",
    box: boxes.inner,
  },
  {
    key: "open",
    name: "Open",
    description:
      "The second panel opens at the side of its row, level with it, and its row keeps a wash of the ink. The left arrow key closes it and returns to the row.",
    code: "MenuInnerContent",
    box: boxes.inner,
  },
];

export type BarState = {
  key: "rest" | "hover" | "open" | "focus" | "disabled";
  name: string;
  description: string;
  code: string;
};

// The states of a trigger, in the order of the page.
export const barStates: readonly BarState[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The triggers stand in a row with no frame and no fill, in the ink. Press one, or reach it with the keyboard and press Enter, to open its menu.",
    code: "MenuBarTrigger",
  },
  {
    key: "hover",
    name: "Hover",
    description: `Under the pointer a trigger takes a wash of the ink at ${measures.wash} percent. Once a menu is open, the pointer on another trigger opens that menu at once.`,
    code: `hover:bg-ink/${measures.wash}`,
  },
  {
    key: "open",
    name: "Open",
    description:
      "While its menu is open, a trigger keeps the same wash, so a person sees which menu the rows under it belong to.",
    code: "data-popup-open",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard a trigger shows the strong line around it. The left and right arrow keys move it along the bar.",
    code: "outline-focus",
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "A menu with nothing to offer keeps its trigger at half the strength. The trigger takes no press, so its menu never opens.",
    code: "<MenuBarTrigger disabled>",
  },
];

// The projects of the tool in use, with who leads each and when it is due. The order is the
// order of their due days, which the story keeps.
export const studioProjects = [
  { name: studio.name, lead: ownerName, due: studio.due },
  { name: coffee.name, lead: editorName, due: coffee.due },
  { name: clinic.name, lead: nextEditorName, due: clinic.due },
  { name: travel.name, lead: editorName, due: travel.due },
] as const;

// The ways to sort the list of projects, from the View menu.
export const sortings = ["Due day", "Name"] as const;

// The words of the tool in use.
export const studioWords = {
  title: "Projects",
  line: "Four projects are in progress. Sort them or show their due days from the View menu.",
  action: "Save changes",
  showDue: "Show due days",
  sortBy: "Sort by",
} as const;
