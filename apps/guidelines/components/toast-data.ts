// What the Toast page says about the toast. The classes live with the part, and every number
// comes from its measures. The words are the words of the sample project.

import { toastMeasures } from "@pcx.agency/design-system/measures/toast";

import { inWords } from "./opening-facts";
import { editorName, ownerName } from "./project-people";
import {
  projectStory,
  storyCounts,
  storyProjects,
  studioPages,
} from "./project-story";
import type { ToastInExample } from "./toast-held";

const { studio, coffee, clinic } = storyProjects;
const { timeout, limit } = toastMeasures;

// The project most toasts of the page are about.
const projectName = studio.name;

// How long the sample tool takes to finish its work, in milliseconds.
export const waitForWork = 1600;

// The toasts of the figure, held open: the oldest first, so the last stands at the bottom.
export const figureToasts: readonly ToastInExample[] = [
  {
    status: "note",
    title: "Review moved to Thursday",
    description: `${ownerName} moved the review by one day.`,
  },
  {
    status: "success",
    title: "Page published",
    description: "The About page is live for the client.",
  },
  {
    status: "success",
    title: "Changes saved",
    description: "The new details are saved for the team.",
  },
];

// One moment of the sample tool in the statuses: a row with its words and its button, and the
// toast the button sends.
export type ToastMoment = {
  key: "note" | "success" | "warning" | "error" | "loading";
  // The row of the screen: what it is about, and a line under it.
  name: string;
  line: string;
  // The button of the row, with the action of the sample tool it stands for.
  send: string;
  toast: ToastInExample;
};

// The screen of the statuses: one row for each status, and one for work under way.
export const statusesWords = {
  title: projectName,
  line: "What the team does on the project this week, one step at a time.",
  name: "Four statuses and a promise",
  description:
    "Each status takes its mark in a tile of its own color, and a screen reader hears its word. A promise waits with the spinner in a tile of Electric Blue.",
  code: "toast.success",
  moments: [
    {
      key: "note",
      name: "Review with the client",
      line: "The client asked for one more day with the new pages.",
      send: "Move the review",
      toast: {
        status: "note",
        title: "Review moved to Thursday",
        description: `The client of ${projectName} gets one more day with the new pages.`,
      },
    },
    {
      key: "success",
      name: "About page",
      line: "The page is written, checked and ready to go live.",
      send: "Publish the page",
      toast: {
        status: "success",
        title: "Page published",
        description: `The About page of ${projectName} is live for everyone with the link.`,
      },
    },
    {
      key: "warning",
      name: "Photos of the team",
      line: "Large pictures of the team, taken for the About page.",
      send: "Upload the photos",
      toast: {
        status: "warning",
        title: "Storage almost full",
        description: `The files of ${projectName} use most of their room, so old drafts may need to go.`,
      },
    },
    {
      key: "error",
      name: "Invite for the client",
      line: "The client gets a link to look at the pages and comment.",
      send: "Send the invite",
      toast: {
        status: "error",
        title: "Invite not sent",
        description:
          "The address of the client was refused, so check it and send the invite again.",
      },
    },
    {
      key: "loading",
      name: "Project brief",
      line: "What the client needs, in a few pages for the whole team.",
      send: "Upload the brief",
      toast: {
        status: "success",
        title: "Brief uploaded",
        description: `The project brief is ready for the team of ${projectName} to read.`,
      },
    },
  ] satisfies readonly ToastMoment[],
  // The toast of the brief while it goes up.
  uploading: {
    title: "Uploading the brief",
    description: `The brief of ${projectName} goes up for the whole team.`,
  },
  failed: "The brief could not go up, so try again in a moment.",
} as const;

// The pages of the website, each published in turn by the example of the stack.
export const pagesToPublish = {
  title: "Pages of the website",
  line: `The ${storyCounts.pages.words} pages of ${projectName}, written and checked by the team.`,
  publish: "Publish all",
  draft: "Draft",
  live: "Live",
  name: "Several toasts at once",
  description: `Press Publish all, then hold the pointer on the stack: it opens into a column, and the time of each toast stands still. ${inWords(limit)} toasts show at once, and the oldest waits hidden behind them.`,
  code: "<Toaster />",
  // The room of time between two toasts, in milliseconds.
  pause: 600,
  pages: [
    {
      key: "home",
      name: studioPages.home.name,
      line: "The first page every visitor sees.",
    },
    {
      key: "about",
      name: studioPages.about.name,
      line: "The story of the team and its people.",
    },
    {
      key: "work",
      name: studioPages.work.name,
      line: "The past projects of the team.",
    },
    {
      key: "contact",
      name: studioPages.contact.name,
      line: "The address and a short form to write.",
    },
  ],
} as const;

// The toast each page of the stack sends once it is live.
export const toastForPage = function toastForPage(
  name: string,
): ToastInExample {
  return {
    status: "success",
    title: `${name} published`,
    description: `The ${name} page of ${projectName} is live for the client.`,
  };
};

// The list of projects of the example with an action, and the toasts of an archive.
export const archiveWords = {
  title: "Projects",
  line: "Every project of the team, the one due first at the top.",
  projects: [studio, coffee, clinic],
  archive: "Archive",
  name: "Undo",
  description:
    "A toast with an action never closes on its own, because a person may need longer to reach it. Undo brings the project back.",
  code: "action",
  toast: function toast(name: string): ToastInExample {
    return {
      status: "success",
      title: "Project archived",
      description: `${name} left the list of projects, with all its pages.`,
    };
  },
  restored: function restored(name: string): ToastInExample {
    return {
      status: "success",
      title: "Project restored",
      description: `${name} is back in the list of projects, with all its pages.`,
    };
  },
  undo: "Undo",
  // The label of the read-out of the section, which names the last action taken.
  readout: "Last action",
} as const;

export type ToastState = {
  key: "closed" | "open";
  name: string;
  description: string;
  code: string;
};

// The states of the stack, in the order of the page. Each is a picture of a toaster held still.
export const toastStates: readonly ToastState[] = [
  {
    key: "closed",
    name: "Closed",
    description: `At rest the newest toast stands in front, and two stand behind it, smaller and higher. Each closes after ${timeout} milliseconds, and a fourth waits hidden until one goes.`,
    code: 'data-expanded="false"',
  },
  {
    key: "open",
    name: "Open",
    description:
      "Under the pointer, or with F6, the stack opens into a column and the time of every toast stands still. The toast in focus shows the outline of the button.",
    code: 'data-expanded="true"',
  },
];

// The toasts of the pictures of the states, the oldest first: four, so one waits past the limit.
export const toastsInStates: readonly ToastInExample[] = [
  {
    status: "note",
    title: "Comment from the client",
    description: `${editorName} was asked to look at the About page again.`,
  },
  {
    status: "success",
    title: "Page shared",
    description: `The ${studioPages.home.name} page of ${projectName} waits for the client.`,
  },
  {
    status: "note",
    title: "Review moved to Thursday",
    description: `${ownerName} moved the review of the new pages by one day.`,
  },
  {
    status: "success",
    title: "Changes saved",
    description: `The new details of ${projectName} are saved for the whole team.`,
  },
];

const { contact, team } = projectStory;

// The settings screen of the section in use.
export const settingsWords = {
  title: "Project settings",
  line: `Who hears about ${projectName}, and how many people of the team work on it.`,
  save: "Save settings",
  fields: [
    {
      key: "contact",
      type: "email",
      label: contact.label,
      description: contact.description,
      value: contact.value,
    },
    {
      key: "team",
      type: "number",
      label: team.label,
      description: team.description,
      value: String(team.value),
    },
  ],
  // The most people a team can have: everyone in the team.
  most: team.value,
  loading: {
    title: "Saving the settings",
    description: `The new settings of ${projectName} go to the whole team.`,
  },
  error: {
    title: "Settings not saved",
    description: `Only ${team.words} people work in the team, so it can’t be any larger.`,
  },
  readout: "Last saved",
} as const;

// The toast at the end of a save, which names the address it saved.
export const settingsSaved = function settingsSaved(address: string) {
  return {
    message: "Settings saved",
    description: `Every update on ${projectName} now goes to ${address}, once a week.`,
  };
};

// The toasts held at first in the screen of the statuses, as an open column: one for each status.
export const statusesHeld: readonly ToastInExample[] = statusesWords.moments
  .filter((moment) => moment.key !== "loading")
  .map((moment) => moment.toast);

// The toasts held at first in the screen of the stack, as the closed stack: one for each page.
export const pagesHeld: readonly ToastInExample[] = pagesToPublish.pages.map(
  (page) => toastForPage(page.name),
);

// The toast held at first in the screen with an action: the archive of a project, with Undo.
export const archiveHeld: readonly ToastInExample[] = [
  {
    ...archiveWords.toast(studio.name),
    action: { label: archiveWords.undo, onClick: () => undefined },
  },
];

// The toast held at first in the screen in use: the last save, which the read-out names too.
export const settingsHeld: readonly ToastInExample[] = [
  {
    status: "success",
    title: settingsSaved(contact.value).message,
    description: settingsSaved(contact.value).description,
  },
];
