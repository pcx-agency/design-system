// What the Tabs pages say about the tabs. The classes live with the part. Every number comes
// from the measures of the part, and the words are those of a project that a person looks after.

import type { TabsListProps } from "@pcx-agency/design-system/components/tabs";

import {
  editorName,
  nextEditorName,
  ownerName,
  projectPeople,
} from "./project-people";
import { projectStory, storyProjects } from "./project-story";

const { name, type, address, contact } = projectStory;

// One line of a panel: a fact, with its term at the start and what it holds after it, or an
// entry of a list, with its name at the start and a note at the end.
export type TabsLine = { start: string; end: string };

// A project, in panels. Each panel holds a few facts or a short list, as the screen of a project
// tool would. The first is the one that is current at the start.
export type WordsForTabsPanel = {
  value: string;
  name: string;
  kind: "facts" | "list";
  lines: readonly TabsLine[];
};

export const tabsProject: readonly WordsForTabsPanel[] = [
  {
    value: "overview",
    name: "Overview",
    kind: "facts",
    lines: [
      { start: type.label, end: type.groups[0].choices[0].label },
      { start: "Owner", end: ownerName },
      { start: "Due date", end: storyProjects.studio.due },
    ],
  },
  {
    value: "files",
    name: "Files",
    kind: "list",
    lines: [
      { start: "brief.pdf", end: `${ownerName}, May 4` },
      { start: "page-list.pdf", end: `${editorName}, May 8` },
      { start: "home-layout.png", end: `${nextEditorName}, May 12` },
    ],
  },
  {
    value: "team",
    name: "Team",
    kind: "list",
    lines: [
      { start: projectPeople[0].name, end: projectPeople[0].role },
      { start: projectPeople[1].name, end: projectPeople[1].role },
      { start: projectPeople[2].name, end: projectPeople[2].role },
    ],
  },
];

// A longer list, for a screen that is narrower than its tabs.
export const tabsLong: readonly WordsForTabsPanel[] = [
  ...tabsProject,
  {
    value: "pages",
    name: "Pages",
    kind: "list",
    lines: [
      { start: "Home", end: "In review" },
      { start: "About", end: "Draft" },
      { start: "Contact", end: "Live" },
    ],
  },
  {
    value: "activity",
    name: "Activity",
    kind: "list",
    lines: [
      {
        start: `${nextEditorName} left a comment on the home page`,
        end: "May 12",
      },
      { start: `${editorName} added the page list`, end: "May 8" },
      { start: `${ownerName} started the project`, end: "May 4" },
    ],
  },
  {
    value: "billing",
    name: "Billing",
    kind: "list",
    lines: [
      { start: "Deposit", end: "$4,000, paid on May 4" },
      { start: "Design", end: `$4,000, due on ${storyProjects.studio.due}` },
      { start: "Launch", end: "$4,000, due on July 10" },
    ],
  },
  {
    value: "settings",
    name: "Settings",
    kind: "facts",
    lines: [
      { start: name.label, end: name.value },
      {
        start: address.label,
        end: `${address.before}${address.value}${address.after}`,
      },
      { start: contact.label, end: contact.value },
    ],
  },
];

// The tab that is current when an example opens.
export const tabsFirst = "overview";

// A look of the list, in the order of the page: its name, when it fits, its code, and how its
// tabs stand. The pill look stands twice, in a row and in a column, so the page shows every
// look the part draws once.
export type RowForTabsLook = {
  key: string;
  variant: NonNullable<TabsListProps["variant"]>;
  orientation: "horizontal" | "vertical";
  name: string;
  description: string;
  code: string;
};

export const tabsLooks: readonly RowForTabsLook[] = [
  {
    key: "line",
    variant: "line",
    orientation: "horizontal",
    name: "Line",
    description:
      "The tabs stand on a hairline, and a line in Electric Blue marks the current one. It carries the sections of a whole page, and a list long enough to scroll.",
    code: 'variant="line"',
  },
  {
    key: "pill",
    variant: "pill",
    orientation: "horizontal",
    name: "Pill",
    description:
      "The tabs stand as pills in one rounded line, with a pill in Electric Blue behind the current tab. It fits a few short tabs that switch between views of one project.",
    code: 'variant="pill"',
  },
  {
    key: "pill-vertical",
    variant: "pill",
    orientation: "vertical",
    name: "Pill, vertical",
    description:
      "The pills stand in a column, in a rounded line that holds the first and the last tab. It fits the narrow side of a project screen, beside the panel it opens.",
    code: 'orientation="vertical"',
  },
];

export type TabsStateRow = {
  key: string;
  name: string;
  description: string;
  code: string;
};

// The states of a tab, in the order of the page.
export const tabsStates: readonly TabsStateRow[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The words are quiet, in the muted ink, and nothing stands under the tab.",
    code: "text-muted-ink",
  },
  {
    key: "hover",
    name: "Hover",
    description:
      "The words take the ink under the pointer, and nothing else changes.",
    code: "hover:text-ink",
  },
  {
    key: "current",
    name: "Current",
    description:
      "The words take the ink, and the line in Electric Blue stands under the tab.",
    code: "data-active",
  },
  {
    key: "focus",
    name: "Focus",
    description: "From the keyboard, the strong line stands inside the tab.",
    code: "outline-focus",
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "The tab is drawn half as strong and takes no press. The arrow keys still stop on it.",
    code: "disabled",
  },
];
