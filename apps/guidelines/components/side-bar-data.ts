// What the Side bar page says about the side bar. The classes live with the part, and every
// number comes from its measures. The words are the words of the sample project: its projects,
// its clients and its settings, in the tool the studio team works in.

import { sideBarMeasures as measures } from "@pcx-agency/design-system/measures/side-bar";

import { avatarPeople } from "./avatar-data";
import { inWords } from "./opening-facts";
import { editorName, nextEditorName, ownerName } from "./project-people";
import {
  projectStory,
  storyProjects,
  studioPages,
  typeName,
} from "./project-story";

const { studio, coffee, clinic, travel } = storyProjects;

// The name of every side bar of the page, for a screen reader.
export const sideBarLabel = "Studio tool";

// The project whose pages the windows of the page show.
export const projectName = studio.name;

// The workspace in the head of the side bar: the studio, with the team under its name.
export const workspace = {
  name: "Studio",
  detail: "Team of three",
} as const;

// The person in the foot of the side bar: the owner of the studio account, with the role as
// the second line. No example shows the email address of a person.
export const [sessionPerson] = avatarPeople;

// The kinds of mark a row of the page takes. The pieces of the page draw each one. No two rows
// of one side bar share a mark: a project takes the mark of what it is, and a client the mark
// of its trade, so a row is still told from the next where the side bar narrows to its marks.
export type RowSymbol =
  | "overview"
  | "inbox"
  | "calendar"
  | "website"
  | "store"
  | "web-application"
  | "phone-application"
  | "coffee-shop"
  | "clinic"
  | "writer"
  | "settings"
  | "profile"
  | "notifications"
  | "theme"
  | "team"
  | "updates";

export type SideBarRow = {
  key: string;
  name: string;
  mark: RowSymbol;
  // The count at the end of the row, where it has one: the tasks still open.
  count?: number;
};

// The rows above the groups, with no label.
export const overviewRows: readonly SideBarRow[] = [
  { key: "overview", name: "Overview", mark: "overview" },
  { key: "inbox", name: "Inbox", mark: "inbox", count: 4 },
  { key: "calendar", name: "Calendar", mark: "calendar" },
];

// The projects of the team, the one due first at the top, with their open tasks.
export const projectRows: readonly SideBarRow[] = [
  { key: "studio", name: studio.name, mark: "website", count: 6 },
  { key: "coffee", name: coffee.name, mark: "store", count: 2 },
  { key: "clinic", name: clinic.name, mark: "web-application", count: 4 },
  { key: "travel", name: travel.name, mark: "phone-application", count: 8 },
];

// The clients of the team, one for each project after the studio's own.
export const clientRows: readonly SideBarRow[] = [
  { key: "coffee-client", name: "Corner coffee shop", mark: "coffee-shop" },
  { key: "clinic-client", name: "Family clinic", mark: "clinic" },
  { key: "travel-client", name: "Travel writer", mark: "writer" },
];

// The rows of the inner list under the settings.
export const settingRows: readonly SideBarRow[] = [
  { key: "general", name: "General", mark: "settings" },
  { key: "team", name: "Team", mark: "team" },
  { key: "updates", name: "Email updates", mark: "updates" },
];

export const groupNames = {
  projects: "Projects",
  clients: "Clients",
  settings: "Settings",
  account: "Account",
  studio: "Studio",
} as const;

// The menu of the workspace, in the head of the side bar.
export const workspaceMenu = {
  label: "Studio",
  rows: [
    { key: "invite", name: "Invite people" },
    { key: "studio-settings", name: "Studio settings" },
  ],
  last: { key: "new-project", name: "New project" },
} as const;

// The menu of a project, behind the action at the end of its row. Nothing in it deletes.
export const projectMenu = [
  { key: "share", name: "Share project" },
  { key: "link", name: "Copy the link" },
  { key: "archive", name: "Archive project" },
] as const;

// The menu of the person, in the foot of the side bar: the person at its head, the rows of the
// account, the theme as an inner menu, and signing out last, under a line.
export const userMenu = {
  rows: [
    { key: "account", name: "Account" },
    { key: "notifications", name: "Notifications" },
  ],
  theme: {
    name: "Theme",
    choices: [
      { value: "device", name: "Match the device" },
      { value: "light", name: "Light" },
      { value: "dark", name: "Dark" },
    ],
  },
  last: { key: "sign-out", name: "Sign out" },
} as const;

// The words of the read-outs of the menus, by the key of their rows.
export const menuWords: Record<string, string> = {
  "invite": "Invite people",
  "studio-settings": "Studio settings",
  "new-project": "New project",
  "share": "Share project",
  "link": "Copy the link",
  "archive": "Archive project",
  "account": "Account",
  "notifications": "Notifications",
  "sign-out": "Sign out",
};

// The pages of the project edited last, in the page beside the side bar of each window of the
// Collapse section. Three fit the window whole, so no row stands cut at its edge.
export const projectPages = [
  {
    name: studioPages.home.name,
    detail: `Ready to review, edited by ${ownerName} today`,
  },
  {
    name: studioPages.about.name,
    detail: `In review, edited by ${editorName} yesterday`,
  },
  {
    name: studioPages.work.name,
    detail: `Started by ${nextEditorName} on Monday`,
  },
] as const;

// The head of the page beside the side bar of each window of the Collapse section.
export const projectPageHead = {
  title: projectName,
  line: `The ${inWords(projectPages.length).toLowerCase()} pages of the website edited last, the newest at the top.`,
  action: "New page",
} as const;

export type CollapseKind = {
  key: "offcanvas" | "icon" | "none";
  name: string;
  description: string;
  code: string;
};

// What a side bar does when it closes, in the order of the page.
export const collapseKinds: readonly CollapseKind[] = [
  {
    key: "icon",
    name: "Narrows to icons",
    description:
      "Closed, the side bar keeps a column of icons, with the tile at its head and the person at its foot. A hint names each row beside it, on hover and on focus.",
    code: 'collapsible="icon"',
  },
  {
    key: "offcanvas",
    name: "Slides away",
    description:
      "Closed, the side bar slides out past the edge of the window, and the page takes its room. It takes no focus while it is away. This is the default.",
    code: 'collapsible="offcanvas"',
  },
  {
    key: "none",
    name: "Stays open",
    description:
      "The side bar has no way to close, on every screen, so it needs no trigger. It suits a tool with few pages and a window that is always wide enough.",
    code: 'collapsible="none"',
  },
];

// The words of the read-outs of the three kinds.
export const collapseWords = {
  open: "Open",
  away: "Slid away",
  narrowed: "Narrowed to icons",
  always: "Always open",
} as const;

export type PieceKey =
  "header" | "groups" | "actions" | "inner" | "user" | "narrowed";

export type SideBarPiece = {
  key: PieceKey;
  name: string;
  description: string;
  code: string;
};

// The parts of the side bar, each in a short side bar of its own, in the order of the page.
export const sideBarPieces: readonly SideBarPiece[] = [
  {
    key: "header",
    name: "Header",
    description:
      "The workspace stands at the head: a tile in Electric Blue, its name and a second line. A press opens the menu of the studio, under the row.",
    code: '<SideBarButton size="large" />',
  },
  {
    key: "groups",
    name: "Groups",
    description:
      "Rows that belong together stand close under a label, and 24 pixels part two groups. The label names its group for a screen reader too.",
    code: "SideBarGroupLabel",
  },
  {
    key: "actions",
    name: "Counts and actions",
    description:
      "A count ends a row where it has one. On a project, the action takes the place of its count under the pointer and with the focus, and opens its menu.",
    code: "SideBarAction",
  },
  {
    key: "inner",
    name: "Inner list",
    description:
      "A row with a chevron opens the rows under it. Their words start on the line of the words above, behind a hairline under the icon.",
    code: "SideBarInnerList",
  },
  {
    key: "user",
    name: "User menu",
    description:
      "The person stands at the foot of the side bar, with the role under the name. A press opens the menu of the account beside the row.",
    code: "SideBarFooter",
  },
  {
    key: "narrowed",
    name: "Narrowed to icons",
    description:
      "Narrowed, every row is a square of 40 with its icon, and the tile and the person keep their place. Point at an icon to read its name in a hint.",
    code: 'collapsible="icon"',
  },
];

export type SideBarState = {
  key: "rest" | "hover" | "focus" | "pressed" | "current" | "disabled";
  name: string;
  description: string;
  code: string;
};

// The states of a row, in the order of the page.
export const sideBarStates: readonly SideBarState[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "A row at rest is quiet: its icon and its words in the muted ink, with no field. Point at a row here, or move to it with the Tab key.",
    code: "SideBarLink",
  },
  {
    key: "hover",
    name: "Hover",
    description: `Under the pointer the row takes the ink, on a wash of the ink at ${measures.wash.hover} percent, in its own shape with 12 pixels of room around it.`,
    code: "hover:bg-ink/quiet",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard the row shows the strong outline of the focus just inside its edge, so the side bar never cuts it and it never lies over a neighbor.",
    code: "outline-focus",
  },
  {
    key: "pressed",
    name: "Pressed",
    description: `While a press holds it, the row takes a deeper wash of the ink, at ${measures.wash.pressed} percent, so the hand feels the row answer before the page changes.`,
    code: "active:bg-ink/strong",
  },
  {
    key: "current",
    name: "Current page",
    description:
      "The page a person is on is the one row with a field at rest: a wash of Electric Blue, with its icon and its words in the ink of that blue.",
    code: "isCurrent",
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "A row that can't be used yet is half as strong and takes no press, such as the archive of a studio that has archived nothing.",
    code: "disabled",
  },
];

// The words of the row that can't be used, in the States section.
export const archiveRow = { name: "Archive" } as const;

export type Destination = {
  key: string;
  // The group the page belongs to, shown at the top of the page.
  place: string;
  title: string;
  line: string;
  action: string;
  rows: readonly { name: string; detail: string; end: string }[];
};

// How many projects of the team a person leads, as a line of a row.
const leadsOf = function leadsOf(name: string): string {
  const count = Object.values(storyProjects).filter(
    (project) => project.lead === name,
  ).length;
  return `Leads ${inWords(count).toLowerCase()} projects of the team`;
};

const teamRows = [
  { name: ownerName, detail: "Owner of the studio account", end: "Owner" },
  { name: editorName, detail: leadsOf(editorName), end: "Editor" },
  { name: nextEditorName, detail: leadsOf(nextEditorName), end: "Editor" },
] as const;

const projectsDue = [studio, coffee, clinic, travel].map((project) => ({
  name: project.name,
  detail: typeName(project.type),
  end: project.due,
}));

// The tasks still open in each project, with the person on each and the day it is due. Their
// count is the count at the end of the row of the project.
const tasksOf: Record<
  string,
  readonly { name: string; detail: string; end: string }[]
> = {
  studio: [
    {
      name: "Write the copy of the home page",
      detail: ownerName,
      end: "June 2",
    },
    {
      name: "Draw the layout of the work page",
      detail: editorName,
      end: "June 4",
    },
    {
      name: "Choose the pictures of the team",
      detail: nextEditorName,
      end: "June 6",
    },
    {
      name: "Check the contact form on a phone",
      detail: nextEditorName,
      end: "June 8",
    },
    { name: "Send the pages to the client", detail: ownerName, end: "June 10" },
    { name: "Put the website live", detail: editorName, end: studio.due },
  ],
  coffee: [
    {
      name: "Add the winter menu to the store",
      detail: editorName,
      end: "July 2",
    },
    {
      name: "Test the payment on a phone",
      detail: nextEditorName,
      end: coffee.due,
    },
  ],
  clinic: [
    {
      name: "Draw the screen of a booking",
      detail: nextEditorName,
      end: "August 6",
    },
    { name: "Write the reminder emails", detail: editorName, end: "August 10" },
    {
      name: "Review the booking with the clinic",
      detail: ownerName,
      end: "August 14",
    },
    { name: "Hand the application over", detail: ownerName, end: clinic.due },
  ],
  travel: [
    {
      name: "Draw the map of a journey",
      detail: nextEditorName,
      end: "August 2",
    },
    {
      name: "Write the first three entries",
      detail: editorName,
      end: "August 6",
    },
    {
      name: "Add the pictures of a day",
      detail: nextEditorName,
      end: "August 10",
    },
    {
      name: "Test the application offline",
      detail: nextEditorName,
      end: "August 14",
    },
    {
      name: "Review the entries with the writer",
      detail: ownerName,
      end: "August 18",
    },
    {
      name: "Draw the icon of the application",
      detail: editorName,
      end: "August 22",
    },
    {
      name: "Write the words of the store page",
      detail: editorName,
      end: "August 26",
    },
    {
      name: "Send the application for review",
      detail: ownerName,
      end: travel.due,
    },
  ],
};

// A page for each project: its type and the day it is due, with the tasks still open.
const projectPage = function projectPage(
  project: (typeof storyProjects)[keyof typeof storyProjects],
  key: string,
): Destination {
  const tasks = tasksOf[key] ?? [];
  return {
    key,
    place: groupNames.projects,
    title: project.name,
    line: `${typeName(project.type)} due ${project.due}, with ${tasks.length} tasks still open across the team.`,
    action: "New task",
    rows: tasks,
  };
};

// A page for each client: the project the team runs for it.
const clientPage = function clientPage(
  key: string,
  name: string,
  project: (typeof storyProjects)[keyof typeof storyProjects],
): Destination {
  return {
    key,
    place: groupNames.clients,
    title: name,
    line: "A client of the studio since spring, with one project running now.",
    action: "New project",
    rows: [
      { name: project.name, detail: typeName(project.type), end: project.due },
    ],
  };
};

// Every page the side bar of the full example opens, by the key of its row.
export const destinations: Record<string, Destination> = {
  "overview": {
    key: "overview",
    place: workspace.name,
    title: "Overview",
    line: "Every project of the team, with the one due first at the top.",
    action: "New project",
    rows: projectsDue,
  },
  "inbox": {
    key: "inbox",
    place: workspace.name,
    title: "Inbox",
    line: "Four comments on the pages of your projects are waiting for an answer.",
    action: "Mark all read",
    rows: [
      { name: `${editorName} on Home`, detail: projectName, end: "Today" },
      { name: `${nextEditorName} on Work`, detail: projectName, end: "Today" },
      { name: `${ownerName} on Menu`, detail: coffee.name, end: "Monday" },
      { name: `${editorName} on Booking`, detail: clinic.name, end: "Monday" },
    ],
  },
  "calendar": {
    key: "calendar",
    place: workspace.name,
    title: "Calendar",
    line: "The days the projects of the team are due, in the order they come.",
    action: "New date",
    rows: projectsDue,
  },
  "studio": projectPage(studio, "studio"),
  "coffee": projectPage(coffee, "coffee"),
  "clinic": projectPage(clinic, "clinic"),
  "travel": projectPage(travel, "travel"),
  "coffee-client": clientPage("coffee-client", "Corner coffee shop", coffee),
  "clinic-client": clientPage("clinic-client", "Family clinic", clinic),
  "travel-client": clientPage("travel-client", "Travel writer", travel),
  "general": {
    key: "general",
    place: groupNames.settings,
    title: "General",
    line: "The name and the address every client of the studio sees.",
    action: projectStory.change.save,
    rows: [
      {
        name: projectStory.name.label,
        detail: projectStory.name.description,
        end: projectName,
      },
      {
        name: projectStory.contact.label,
        detail: projectStory.contact.description,
        end: projectStory.contact.value,
      },
    ],
  },
  "team": {
    key: "team",
    place: groupNames.settings,
    title: "Team",
    line: "The three people of the studio, and what each of them can change.",
    action: "Invite",
    rows: teamRows,
  },
  "updates": {
    key: "updates",
    place: groupNames.settings,
    title: "Email updates",
    line: "What the studio sends to its shared address, and how often it does so.",
    action: projectStory.change.save,
    rows: projectStory.updates.choices.map((choice) => ({
      name: choice.label,
      detail:
        choice.description === ""
          ? "Sent once a day, in one email"
          : choice.description,
      end: "On",
    })),
  },
};

// The words of the read-outs beside the whole tool.
export const wordsForTool = {
  page: "Last page opened",
  action: "Last menu row",
  state: "Side bar",
} as const;

export type SettingsPage = {
  key: string;
  name: string;
  mark: RowSymbol;
  group: string;
  title: string;
  line: string;
  rows: readonly { key: string; name: string; detail: string; isOn: boolean }[];
};

// The pages of the settings of the studio's tool, for the In use section: the account of the
// person first, then the studio. Each row is a choice a person turns on or off.
export const settingsPages: readonly SettingsPage[] = [
  {
    key: "notifications",
    name: "Notifications",
    mark: "notifications",
    group: groupNames.account,
    title: "Notifications",
    line: "What the tool tells you about, and what it keeps quiet until you look.",
    rows: [
      {
        key: "comments",
        name: "Comments on your pages",
        detail: "A note each time someone answers you or asks for a change",
        isOn: true,
      },
      {
        key: "due",
        name: "Projects due this week",
        detail: "One note on Monday morning, with every day that is close",
        isOn: true,
      },
      {
        key: "invites",
        name: "People who join the studio",
        detail: "A note when an invited person signs in for the first time",
        isOn: false,
      },
    ],
  },
  {
    key: "profile",
    name: "Profile",
    mark: "profile",
    group: groupNames.account,
    title: "Profile",
    line: "What the rest of the team sees beside your name in every project.",
    rows: [
      {
        key: "role",
        name: "Show your role",
        detail: "Your role stands under your name in the lists of the team",
        isOn: true,
      },
      {
        key: "status",
        name: "Show when you are active",
        detail: "A point at the corner of your avatar while the tool is open",
        isOn: true,
      },
    ],
  },
  {
    key: "theme",
    name: "Theme",
    mark: "theme",
    group: groupNames.account,
    title: "Theme",
    line: "How the tool looks on this device, by day and by night alike.",
    rows: [
      {
        key: "device",
        name: "Match the device",
        detail: "Light by day and dark at night, as the device itself is set",
        isOn: true,
      },
      {
        key: "motion",
        name: "Less motion",
        detail: "Panels appear in place, with no move and no fade at all",
        isOn: false,
      },
    ],
  },
  {
    key: "team",
    name: "Team",
    mark: "team",
    group: groupNames.studio,
    title: "Team",
    line: "What the people of the studio can do in the projects they join.",
    rows: [
      {
        key: "editors",
        name: "Editors invite people",
        detail: "An editor can bring a client into a project of their own",
        isOn: false,
      },
      {
        key: "archive",
        name: "Editors archive projects",
        detail: "An editor can move a finished project into the archive",
        isOn: true,
      },
    ],
  },
  {
    key: "updates",
    name: "Email updates",
    mark: "updates",
    group: groupNames.studio,
    title: "Email updates",
    line: "What the studio sends to its shared address, and how often it does so.",
    rows: projectStory.updates.choices.map((choice, index) => ({
      key: choice.value,
      name: choice.label,
      detail:
        choice.description === ""
          ? "Sent once a day, in one email to the studio"
          : choice.description,
      isOn: index === 0,
    })),
  },
];

// The words of the In use section.
export const inUseWords = {
  page: "Last page opened",
  choice: "Last choice changed",
  save: projectStory.change.save,
} as const;
