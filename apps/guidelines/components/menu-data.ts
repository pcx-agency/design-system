// What the Menu page says about the menu. The classes live with the part, and every number
// comes from its measures. The words are those of the sample project: its pages, and the
// projects of the team. The Context menu page shows the same rows, opened at a pointer.

import { dotsDescription } from "./board-choices-data";
import { buttonLooks } from "./button-data";
import type { ButtonLook } from "./button-data";
import type { projectStates } from "./project-story";
import { projectStory, studioPages } from "./project-story";
import { shareActions, shareTrigger } from "./share-inner-menu-data";

export type MenuRow = {
  name: string;
  // The keys of the row, where it has some, and their name for a screen reader.
  keys?: string;
  keysNamed?: string;
};

// The menu of a project, which the figure and the looks open.
export const projectRows: readonly MenuRow[] = [
  { name: "Open project", keys: "⌘O", keysNamed: "Meta+O" },
  { name: "Share project" },
  { name: "Duplicate project", keys: "⌘D", keysNamed: "Meta+D" },
];
export const projectLast = "Archive project";

// The row of the figure that holds the pointer, so the figure shows the field of a row under
// it.
export const projectPointed = "Share project";

// The rows of the menu of a page, in two groups, each under its label.
export const pageGroups = [
  { label: "Page", rows: ["Open page", "Preview page"] },
  { label: shareTrigger, rows: shareActions },
] as const;

// The rows of the menu of a page, each with an icon, and keys where it has some.
export const pageIconRows = [
  { key: "edit", name: "Edit page", keys: "⌘E", keysNamed: "Meta+E" },
  { key: "duplicate", name: "Duplicate page", keys: "⌘D", keysNamed: "Meta+D" },
  { key: "share", name: "Share page" },
] as const;

// The rows of the menu of a page around its inner menu, the one before it and the one after.
export const innerRows = {
  first: "Open page",
  last: "Preview page",
};

// The menu of a page in review: it can't be published until the review is over.
export const reviewRows = ["Open page", "Duplicate page"] as const;
export const reviewLast = "Publish page";

export type MenuExample = {
  key: string;
  name: string;
  description: string;
  code: string;
};

// What each look of the trigger is for, in the order of the Button page. The look is the
// Button's, passed to the trigger through `render`, so the code says that: the trigger itself
// takes no `variant`.
export const menuLooks: readonly (MenuExample & { key: ButtonLook["key"] })[] =
  buttonLooks.map((look) => ({
    key: look.key,
    name: look.name,
    code: `render={<Button variant="${look.key}" />}`,
    description: {
      default:
        "For the one menu of a view that holds its main actions, such as the actions of the project a person has open.",
      secondary:
        "For a menu that stands beside the main action, on a soft fill of its own color.",
      outline:
        "For a quiet menu inside a line, such as the menu at the end of a row of a list.",
      ghost:
        "For a menu in a bar of other actions, with a soft fill only under the pointer and while it is open.",
      link: "For a menu in a line of words, which reads as a link until a person opens it.",
    }[look.key],
  }));

// The two rows of the sections.
export const menuSections: readonly MenuExample[] = [
  {
    key: "groups",
    name: "Groups",
    description:
      "A label names the rows of a group, and a line parts one group from the next. A screen reader reads the label before the rows it names.",
    code: "MenuGroup",
  },
  {
    key: "icons",
    name: "Icons and keys",
    description:
      "An icon before the words shows the kind of action at a glance, in the muted ink. The keys of a row stand at its end, in the code type.",
    code: "MenuShortcut",
  },
];

// The two rows of the choices.
export const menuChoices: readonly MenuExample[] = [
  {
    key: "checks",
    name: "Checks",
    description:
      "A row with a check turns one thing on or off. The menu stays open while a person changes it, so several change in one visit.",
    code: "MenuCheck",
  },
  {
    key: "dots",
    name: "Dots",
    description: dotsDescription,
    code: "MenuRadioItem",
  },
];

// The two rows of the inner menu.
export const menuInners: readonly MenuExample[] = [
  {
    key: "closed",
    name: "Closed",
    description:
      "A row with a chevron at its end holds a second panel. The pointer at rest on it or the right arrow key opens that panel.",
    code: "MenuInnerTrigger",
  },
  {
    key: "open",
    name: "Open",
    description:
      "The second panel opens at the side of its row, level with it. Its row keeps a wash of the ink at 10 percent, and the left arrow key closes it.",
    code: "MenuInnerContent",
  },
];

// The rows of the menu of a project in the section on a row that deletes: rows of work, a line,
// and the row that deletes, last. Each has an icon, so the words of every row line up.
export const deletingRows = [
  { key: "open", name: "Open project", keys: "⌘O", keysNamed: "Meta+O" },
  { key: "share", name: "Share project" },
  {
    key: "duplicate",
    name: "Duplicate project",
    keys: "⌘D",
    keysNamed: "Meta+D",
  },
] as const;
export const deletingLast = {
  name: "Delete project",
  keys: "⌘⌫",
  keysNamed: "Meta+Backspace",
};

// The one row of the section on a row that deletes.
export const menuDeleting: MenuExample = {
  key: "deleting",
  name: "Delete row",
  description:
    "The row that deletes stands last, under a line. Its words and its icon are Digital Pink, and a solid Digital Pink field stands under the pointer, never Electric Blue.",
  code: 'variant="deleting"',
};

export type MenuState = MenuExample & {
  key: "rest" | "open" | "focus" | "highlight" | "row" | "trigger";
};

// The states of the trigger and of the rows, in the order of the page. The rest one is live, and
// the others are pictures of the menu in their state.
export const menuStates: readonly MenuState[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "Closed, the menu is not in the page at all. Its trigger is any element that takes a press, a button here, and a press opens the menu under it.",
    code: "MenuTrigger",
  },
  {
    key: "open",
    name: "Open",
    description:
      "While its menu is open, the trigger keeps the wash it has under the pointer, so a person sees what the rows belong to.",
    code: "data-popup-open",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the trigger, and Enter or Space opens its menu.",
    code: "outline-focus",
  },
  {
    key: "highlight",
    name: "Highlighted row",
    description:
      "The row under the pointer or the arrow keys takes a solid field of Electric Blue, and its words and its keys turn to the letters of that field.",
    code: "data-highlighted",
  },
  {
    key: "row",
    name: "Disabled row",
    description:
      "A page in review can't be published yet, so its row stays in its place, half as strong. The arrow keys still reach it, and a press does nothing.",
    code: "<MenuItem disabled>",
  },
  {
    key: "trigger",
    name: "Disabled trigger",
    description:
      "A menu with nothing a person can do now keeps its button half as strong. The button takes no press, so its menu never opens.",
    code: "<MenuTrigger disabled>",
  },
];

// The two states a page of the website moves between in the screen in use.
export type PageState =
  typeof projectStates.review | typeof projectStates.draft;

// The address of the website, before the path of a page: studio.example.
const website = `${projectStory.address.value}${projectStory.address.after}`;

// The pages of the Studio website in the screen in use, each with its address and the state it
// starts in, as the story gives them.
export const pagesInUse: readonly {
  name: string;
  address: string;
  state: PageState;
}[] = Object.values(studioPages).map(({ name, path, state }) => ({
  name,
  address: `${website}${path}`,
  state,
}));

// The words of the screen in use: its name, the website its pages belong to, and the rows of
// the menu of a page. A row that moves a page to the state it is in already can't be used.
export const pagesInUseWords = {
  title: "Pages",
  website: projectStory.name.value,
  preview: "Preview page",
  review: "Send to review",
  draft: "Move back to draft",
} as const;
