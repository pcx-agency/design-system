// What the Table page says about the table. The classes live with the part, and every number
// comes from its measures. The words are the words of the sample project: the team of the
// studio, the invoices of its clients, the projects it runs and the pages of the Studio website.
// Each example shows something else the tool of the team holds, so no two tables are the same.

import type { BadgeProps } from "@pcx-agency/design-system/components/badge";
import { tableMeasures as measures } from "@pcx-agency/design-system/measures/table";

import { avatarPeople } from "./avatar-data";
import type { AvatarPerson } from "./avatar-data";
import {
  pastProjects,
  projectStates,
  storyCounts,
  storyProjects,
  studioPages,
  typeName,
} from "./project-story";

const [owner, editor, nextEditor] = avatarPeople;
const { studio, coffee, clinic, travel, recipe, city } = storyProjects;

type BadgeColor = NonNullable<BadgeProps["color"]>;

// A state, as a badge says it: its word and its color.
export type StateForTable = { name: string; color: BadgeColor };

// The states of a person, an invoice, a project and a page. Electric Blue says what is live or
// moving, Digital Pink what is late, and the ink what rests.
export const statesForTable = {
  active: { name: "Active", color: "electric-blue" },
  away: { name: "Away", color: "ink" },
  paid: { name: "Paid", color: "electric-blue" },
  sent: { name: "Sent", color: "ink" },
  late: { name: "Late", color: "digital-pink" },
  progress: { name: "In progress", color: "electric-blue" },
  review: { name: "In review", color: "deep-tech-purple" },
  done: { name: "Done", color: "ink" },
  draft: { name: "Draft", color: "ink" },
} as const satisfies Record<string, StateForTable>;

// The person of the team with the given name, such as the lead of a project of the story.
const personOf = function personOf(name: string): AvatarPerson {
  return avatarPeople.find((person) => person.name === name) ?? owner;
};

// The badge of a state of the story. The Badge page draws the projects in use with it too.
export const stateOf = function stateOf(
  state: (typeof projectStates)[keyof typeof projectStates],
): StateForTable {
  const states = {
    [projectStates.progress]: statesForTable.progress,
    [projectStates.review]: statesForTable.review,
    [projectStates.draft]: statesForTable.draft,
    [projectStates.done]: statesForTable.done,
  };
  return states[state];
};

// The team: a person, the state of the person, the day each joined the team, and the day each
// was last in the tool.
export type MemberForTable = {
  person: AvatarPerson;
  state: StateForTable;
  joined: string;
  seen: string;
};

export const teamForTable: readonly MemberForTable[] = [
  {
    person: owner,
    state: statesForTable.active,
    joined: "January 8",
    seen: "Today",
  },
  {
    person: editor,
    state: statesForTable.active,
    joined: "February 16",
    seen: "Today",
  },
  {
    person: nextEditor,
    state: statesForTable.away,
    joined: "April 2",
    seen: "Yesterday",
  },
];

// The invoices of the clients, each with its number, the day it was sent and its amount, in
// dollars. The amounts are even, as every number of a page.
export type InvoiceForTable = {
  number: string;
  project: string;
  sent: string;
  state: StateForTable;
  amount: number;
};

export const invoicesForTable: readonly InvoiceForTable[] = [
  {
    number: "1024",
    project: studio.name,
    sent: "May 2",
    state: statesForTable.paid,
    amount: 4200,
  },
  {
    number: "1026",
    project: coffee.name,
    sent: "May 16",
    state: statesForTable.paid,
    amount: 2800,
  },
  {
    number: "1028",
    project: clinic.name,
    sent: "June 2",
    state: statesForTable.sent,
    amount: 3600,
  },
  {
    number: "1030",
    project: travel.name,
    sent: "April 20",
    state: statesForTable.late,
    amount: 1400,
  },
];

// An amount in dollars, with a comma between the thousands, such as "$4,200".
export const dollars = function dollars(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
};

// The kind of a project, as the story names it, which picks the tile of the project.
export type ProjectKind =
  (typeof storyProjects)[keyof typeof storyProjects]["type"];

// A project of the team, with all a table of projects can show of it.
export type ProjectForTable = {
  key: string;
  name: string;
  kind: ProjectKind;
  type: string;
  lead: AvatarPerson;
  due: string;
  // The order of the day it is due, so a column of days sorts by the calendar.
  dueOrder: number;
  screens: number;
  // How far the project has come, in percent.
  progress: number;
  budget: number;
  state: StateForTable;
};

// The projects of the team, the one due first at the top, and the two it handed over last.
export const projectsForTable: readonly ProjectForTable[] = [
  {
    key: "studio",
    name: studio.name,
    kind: studio.type,
    type: typeName(studio.type),
    lead: personOf(studio.lead),
    due: studio.due,
    dueOrder: 1,
    screens: 10,
    progress: 80,
    budget: 12000,
    state: stateOf(studio.state),
  },
  {
    key: "coffee",
    name: coffee.name,
    kind: coffee.type,
    type: typeName(coffee.type),
    lead: personOf(coffee.lead),
    due: coffee.due,
    dueOrder: 2,
    screens: 16,
    progress: 60,
    budget: 18000,
    state: stateOf(coffee.state),
  },
  {
    key: "clinic",
    name: clinic.name,
    kind: clinic.type,
    type: typeName(clinic.type),
    lead: personOf(clinic.lead),
    due: clinic.due,
    dueOrder: 4,
    screens: 12,
    progress: 40,
    budget: 16000,
    state: stateOf(clinic.state),
  },
  {
    key: "travel",
    name: travel.name,
    kind: travel.type,
    type: typeName(travel.type),
    lead: personOf(travel.lead),
    due: travel.due,
    dueOrder: 6,
    screens: 8,
    progress: 20,
    budget: 14000,
    state: stateOf(travel.state),
  },
  {
    key: "recipe",
    name: recipe.name,
    kind: recipe.type,
    type: typeName(recipe.type),
    lead: personOf(recipe.lead),
    due: recipe.due,
    dueOrder: 8,
    screens: 6,
    progress: 10,
    budget: 8000,
    state: stateOf(recipe.state),
  },
  {
    key: "city",
    name: city.name,
    kind: city.type,
    type: typeName(city.type),
    lead: personOf(city.lead),
    due: city.due,
    dueOrder: 10,
    screens: 14,
    progress: 0,
    budget: 20000,
    state: stateOf(city.state),
  },
  {
    key: "garden",
    name: pastProjects.garden.name,
    kind: pastProjects.garden.type,
    type: typeName(pastProjects.garden.type),
    lead: personOf(pastProjects.garden.lead),
    due: pastProjects.garden.done,
    dueOrder: -2,
    screens: 10,
    progress: 100,
    budget: 10000,
    state: stateOf(projectStates.done),
  },
  {
    key: "bike",
    name: pastProjects.bike.name,
    kind: pastProjects.bike.type,
    type: typeName(pastProjects.bike.type),
    lead: personOf(pastProjects.bike.lead),
    due: pastProjects.bike.done,
    dueOrder: -4,
    screens: 6,
    progress: 100,
    budget: 6000,
    state: stateOf(projectStates.done),
  },
];

// The six projects the team runs now, the one due first at the top.
export const runningProjects = projectsForTable.slice(
  0,
  storyCounts.projects.value,
);

// A page of the Studio website: its name, what it holds, its state, the person who changed it
// last and when.
export type PageForTable = {
  key: string;
  name: string;
  line: string;
  state: StateForTable;
  editor: AvatarPerson;
  changed: string;
};

export const pagesForTable: readonly PageForTable[] = [
  {
    key: "home",
    name: studioPages.home.name,
    line: "The first page a visitor sees",
    state: stateOf(studioPages.home.state),
    editor,
    changed: "June 2",
  },
  {
    key: "work",
    name: studioPages.work.name,
    line: "The past projects of the studio",
    state: stateOf(studioPages.work.state),
    editor: nextEditor,
    changed: "June 8",
  },
  {
    key: "contact",
    name: studioPages.contact.name,
    line: "A form that writes to the team",
    state: stateOf(studioPages.contact.state),
    editor,
    changed: "June 6",
  },
  {
    key: "about",
    name: studioPages.about.name,
    line: "The team and how it works",
    state: stateOf(studioPages.about.state),
    editor: owner,
    changed: "May 20",
  },
];

// The words over the columns, so every table names a column the same way.
export const columnWords = {
  person: "Person",
  state: "State",
  joined: "Joined",
  seen: "Last seen",
  project: "Project",
  invoice: "Invoice",
  sent: "Sent",
  amount: "Amount",
  lead: "Lead",
  progress: "Progress",
  due: "Due",
  type: "Type",
  screens: "Screens",
  budget: "Budget",
  page: "Page",
  editor: "Changed by",
  changed: "Changed",
  inAll: "In all",
  actions: "Actions",
} as const;

// The name of each table for a screen reader, which it takes as its caption.
export const captions = {
  opening: "The team of the studio, with the state of each person",
  team: "The team of the studio, with the day each person was last seen",
  invoices: "The invoices of the clients, with the amount of each and in all",
  progress: "The projects of the team, with how far each has come",
  wide: "Every fact of the projects of the team, in a table wider than its column",
  sorting: "The projects of the team, which a person can sort",
  selection: `The pages of the ${studio.name}, which a person can select`,
  states: `The pages of the ${studio.name}, held in each state of the table`,
  inUse: "The projects of the team, to search, filter, sort and select",
} as const;

export type TableKind = {
  key: "team" | "invoices" | "progress" | "wide";
  name: string;
  description: string;
  code: string;
};

// The kinds of tables, in the order of the section.
export const tableKinds: readonly TableKind[] = [
  {
    key: "team",
    name: "People",
    description:
      "The name of a person stands with the avatar, over the role in the muted ink. It is the heading of its row, so a screen reader names the row by it.",
    code: 'scope="row"',
  },
  {
    key: "invoices",
    name: "Amounts",
    description:
      "A number stands at the end of its column in tabular figures, in the ink at the semi-bold weight. The sum in the foot is bold, right under the amounts.",
    code: "TableFooter",
  },
  {
    key: "progress",
    name: "Progress",
    description:
      "A cell holds a part of the system, such as an avatar or a progress line. The percent after the line is a number, so it stands at the end.",
    code: "TableCell",
  },
  {
    key: "wide",
    name: "Wide",
    description:
      "A table wider than its column scrolls inside itself. The column of names stays in place, and a hairline marks each side that hides more.",
    code: "isStartFixed",
  },
];

// The states of the held table, each with the place of the table that shows it.
export type TableState = {
  key: "rest" | "hover" | "selected" | "sorted" | "focus";
  name: string;
  description: string;
  code: string;
};

export const tableStates: readonly TableState[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "Contact and Home rest: no fill, and a quiet hairline of Slate between the two.",
    code: "TableRow",
  },
  {
    key: "hover",
    name: "Hover",
    description: `Work is under the pointer, so its row takes the ink at ${measures.hover} percent, from one end of the lines to the other.`,
    code: "onClick",
  },
  {
    key: "selected",
    name: "Selected",
    description: `About is selected, so its row takes Electric Blue at ${measures.wash} percent, and the lines stay where they are.`,
    code: "isSelected",
  },
  {
    key: "sorted",
    name: "Sorted",
    description:
      "The rows are in the order of the page name, with its blue chevron up.",
    code: 'sort="ascending"',
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "The heading Changed has the focus, with the outline inside its button.",
    code: "outline-focus",
  },
];

// The orders of the table of sorting, and what the read-out says for each.
export type ColumnForSorting = "name" | "due" | "screens";

export const sortingWords = {
  title: "Projects",
  line: `The ${storyCounts.projects.words} projects the team runs now. Press a heading to sort by it, and again to turn the order.`,
  label: "Order of the rows",
  none: "Date added",
  orders: {
    name: { ascending: "Project, A to Z", descending: "Project, Z to A" },
    due: { ascending: "Due, soonest first", descending: "Due, latest first" },
    screens: {
      ascending: "Screens, fewest first",
      descending: "Screens, most first",
    },
  },
} as const;

export const selectionWords = {
  title: "Pages",
  line: `The pages of the ${studio.name}. Select the pages to publish with the box or a press on the row.`,
  label: "Selected pages",
  all: "Select every page",
} as const;

export const inUseWords = {
  title: "Projects",
  line: "Every project of the team, with the person who leads it and the day it is due.",
  action: "New project",
  search: "Search projects by name",
  placeholder: "Search by name",
  filter: "Filter by state",
  everyState: "All states",
  all: "Select every project on this page",
  empty: "No project of the team matches the search and the filter.",
  selected: "Selected projects",
  order: "Order of the rows",
  last: "Last action",
  pages: "Pages of the projects",
  actions: ["Open project", "Copy link", "Archive"],
} as const;
