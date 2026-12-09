// What the Menu page says about the menu. The classes live with the part, and every number
// comes from its measures. The words are those of the sample project: its pages, and the
// projects of the team. The Context menu page shows the same rows, opened at a pointer.

import { menuMeasures as measures } from "@pcx-agency/design-system/measures/menu";

import { buttonLooks } from "./button-data";
import type { ButtonLook } from "./button-data";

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
  { label: "Share", rows: ["Send by email", "Copy the link"] },
] as const;

// The rows of the menu of a page, each with an icon, and keys where it has some.
export const pageIconRows = [
  { key: "edit", name: "Edit page", keys: "⌘E", keysNamed: "Meta+E" },
  { key: "duplicate", name: "Duplicate page", keys: "⌘D", keysNamed: "Meta+D" },
  { key: "share", name: "Share page" },
] as const;

// What a board shows, and how close its rows stand.
export const viewChecks = ["Grid", "Rulers"] as const;
export const densities = ["Compact", "Comfortable", "Spacious"] as const;

// The rows of the menu of a page with an inner menu, and the rows of that inner menu.
export const innerRows = {
  first: "Open page",
  inner: "Share",
  last: "Preview page",
};
export const shareActions = ["Send by email", "Copy the link"] as const;

// The menu of a page in review: it can't be published until the review is over.
export const reviewRows = ["Open page", "Duplicate page"] as const;
export const reviewLast = "Publish page";

export type MenuExample = {
  key: string;
  name: string;
  description: string;
  code: string;
};

// What each look of the trigger is for, in the order of the Button page.
export const menuLooks: readonly (MenuExample & { key: ButtonLook["key"] })[] =
  buttonLooks.map((look) => ({
    key: look.key,
    name: look.name,
    code: `variant="${look.key}"`,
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
    description: `Rows with a dot choose one of several. A check or a dot stands in a column of ${measures.icon} pixels at the start, so the words of every row line up.`,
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

// The two rows of the disabled section.
export const menuDisabled: readonly MenuExample[] = [
  {
    key: "row",
    name: "A row",
    description:
      "A page in review can't be published yet, so its row stays in its place at half the strength. The arrow keys still reach it, and a press does nothing.",
    code: "<MenuItem disabled>",
  },
  {
    key: "trigger",
    name: "The trigger",
    description:
      "A menu with nothing a person can do now keeps its button at half the strength. The button takes no press, so its menu never opens.",
    code: "<MenuTrigger disabled>",
  },
];
