// What the Dialog pages say about the dialog. The classes live with the part. The numbers come
// from the measures of the part, which the rules read themselves. The words of an example are
// plain words about an imaginary project.

import type { DialogWidth } from "@pcx-agency/design-system/components/dialog";
import { dialogMeasures } from "@pcx-agency/design-system/measures/dialog";

import {
  editorName,
  nextEditorName,
  ownerName,
  projectPeople,
} from "./project-people";
import { projectStory } from "./project-story";

export const dialogName = projectStory.name.value;

// The dialog of the figure: a person exports the project. Its description fills one line of
// the dialog, and two on a phone.
export const exportWords = {
  title: "Export project",
  description: "Each page, image and font, in a single ZIP file.",
  cancel: "Cancel",
  action: "Export",
};

// The dialog that adds a page to the website of the project: one field, for its name. A held
// picture shows the field with a name typed in it. The description of the story is a short
// line, so the dialog says more, and fills its line: who sees the page, and until when.
export const pageWords = {
  title: projectStory.page.title,
  description: "A draft that only your team sees until it is live.",
  label: projectStory.page.label,
  placeholder: projectStory.page.placeholder,
  value: projectStory.page.value,
  cancel: projectStory.page.cancel,
  save: projectStory.page.save,
};

// A page of the website of the project, in the list of the Form section: its name, and who
// changed it last.
export type WebsitePage = { name: string; edited: string };

// The pages of the website, in the order of its menu.
export const websitePages: readonly WebsitePage[] = [
  { name: "Home", edited: `Edited by ${ownerName} today` },
  { name: "About", edited: `Edited by ${editorName} yesterday` },
  { name: "Work", edited: `Edited by ${ownerName} on Monday` },
  { name: "Contact", edited: `Edited by ${nextEditorName} last week` },
];

// The words of the list of pages, over it, and the line of a page the dialog has just added.
export const pageListWords = {
  heading: "Pages",
  line: ", and a new one joins the list as a draft.",
  added: "Draft, added just now",
};

// A long list in the body of a dialog, which scrolls: each change, who made it and when. The
// screen under the dialog shows the latest few, and its button opens them all.
export const historyWords = {
  heading: "History",
  trigger: "All changes",
  title: "Project history",
  description: `Every change to ${dialogName}, the newest first.`,
  done: "Done",
};

// How many changes the screen shows before the dialog.
export const historyShown = 3;

export type HistoryEntry = {
  change: string;
  person: string;
  date: string;
  month: string;
};

// The changes of the project, the newest first, each with the month it falls in, so the dialog
// can group them.
export const historyEntries: readonly HistoryEntry[] = [
  {
    change: "Website live",
    person: editorName,
    date: "April 24",
    month: "April",
  },
  {
    change: "Launch planned",
    person: ownerName,
    date: "April 20",
    month: "April",
  },
  {
    change: "Words proofread",
    person: ownerName,
    date: "April 16",
    month: "April",
  },
  {
    change: "Phone layouts checked",
    person: nextEditorName,
    date: "April 14",
    month: "April",
  },
  {
    change: "Forms tested",
    person: editorName,
    date: "April 10",
    month: "April",
  },
  {
    change: "Content added",
    person: nextEditorName,
    date: "April 8",
    month: "April",
  },
  {
    change: "Pages built",
    person: editorName,
    date: "April 2",
    month: "April",
  },
  {
    change: "Type chosen",
    person: editorName,
    date: "March 20",
    month: "March",
  },
  {
    change: "Colors chosen",
    person: nextEditorName,
    date: "March 18",
    month: "March",
  },
  {
    change: "Visual design started",
    person: nextEditorName,
    date: "March 16",
    month: "March",
  },
  {
    change: "Layouts reviewed",
    person: ownerName,
    date: "March 12",
    month: "March",
  },
  {
    change: "Page list shared",
    person: nextEditorName,
    date: "March 10",
    month: "March",
  },
  {
    change: "Research finished",
    person: editorName,
    date: "March 6",
    month: "March",
  },
  {
    change: "Brief approved",
    person: ownerName,
    date: "March 2",
    month: "March",
  },
];

// The months of the history, the newest first, each with its changes.
export const historyMonths = [
  ...new Set(historyEntries.map((entry) => entry.month)),
].map((month) => ({
  month,
  entries: historyEntries.filter((entry) => entry.month === month),
}));

// The team of the example in use, and the dialog that invites one more person. A person of
// the team has a name and a role. An invite has only the address that was typed, so it stands
// where the name would, and its role says that it is an invite.
export type TeamMember = { name: string; role: string };

export const teamRoles = ["Editor", "Viewer", "Owner"] as const;

export const team: readonly TeamMember[] = projectPeople;

export const inviteWords = {
  heading: "Team",
  line: "An invite joins the list at once, and stays there until it is accepted.",
  trigger: "Invite person",
  title: "Invite a person",
  description: `They get an email with a link to ${dialogName}.`,
  email: "Email",
  placeholder: projectStory.contact.placeholder,
  role: "Role",
  cancel: "Cancel",
  send: "Send invite",
};

export type DialogRow = {
  key: "open" | "focus";
  name: string;
  description: string;
  code: string;
};

// The states a dialog shows, in the order of the page. Closed, the dialog is not in the page,
// which the text of the section says.
export const dialogStates: readonly DialogRow[] = [
  {
    key: "open",
    name: "Open",
    description:
      "It stands in the middle of the window, on the scrim, and the page behind it can't be reached.",
    code: "data-open",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "The first focus lands on the first thing a person can reach, here the field, so they can type at once. From the keyboard, the strong line stands around it.",
    code: "outline-focus",
  },
];

export type RowForWidth = {
  key: DialogWidth;
  name: string;
  trigger: string;
  description: string;
  measure: string;
  code: string;
};

// The three widths, in the order of the page: the smallest first. Each opens the dialog that
// suits it, and its description says what the width is for.
export const dialogWidths: readonly RowForWidth[] = [
  {
    key: "small",
    name: "Small",
    trigger: "Edit contact",
    description:
      "For one short choice or one field, which a person answers in a moment with the page still in view behind it.",
    measure: `${dialogMeasures.widths.small}px`,
    code: 'width="small"',
  },
  {
    key: "default",
    name: "Default",
    trigger: inviteWords.trigger,
    description:
      "For a form of a few fields. It is the width a dialog has when none is given, and the one the alert dialog keeps.",
    measure: `${dialogMeasures.widths.default}px`,
    code: 'width="default"',
  },
  {
    key: "large",
    name: "Large",
    trigger: "Review pages",
    description:
      "For a list or fields in two columns, where every row needs room to read at a glance. It is as wide as a sheet from the top.",
    measure: `${dialogMeasures.widths.large}px`,
    code: 'width="large"',
  },
];

// The small dialog: one field, for the address the updates of the project go to. Its
// description fills two lines of the dialog.
export const contactWords = {
  title: "Edit contact",
  description: projectStory.contact.description,
  label: projectStory.contact.label,
  value: projectStory.contact.value,
  cancel: projectStory.change.cancel,
  save: projectStory.change.save,
};

// The large dialog: the pages of the website, with who changed each one last and when, in three
// columns, ready for a review.
export const reviewWords = {
  title: "Review pages",
  description: `Every page of ${dialogName}, with who changed it last and when.`,
  columns: { page: "Page", person: "Edited by", day: "Edited" },
  cancel: "Not now",
  start: "Start review",
};

export type ReviewRow = { page: string; person: string; day: string };

export const reviewRows: readonly ReviewRow[] = [
  { page: "Home", person: ownerName, day: "Today" },
  { page: "About", person: editorName, day: "Yesterday" },
  { page: "Work", person: ownerName, day: "Monday" },
  { page: "Contact", person: nextEditorName, day: "Last week" },
];
