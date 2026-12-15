// What the Alert page says about the alert. The classes live with the part, and every number
// comes from its measures. The words are the words of an example project.

import type { StatusName } from "@pcx.agency/design-system/components/status-marks";

import { inWords } from "./opening-facts";
import { editorName } from "./project-people";
import { projectStory, storyProjects, studioPages } from "./project-story";

const { contact } = projectStory;
const { studio } = storyProjects;
const { home, about, work, contact: contactPage } = studioPages;

// The pages of the screen in use, and which of them has a description yet.
export type AlertPage = {
  name: string;
  path: string;
  isDescribed: boolean;
};

export const alertPages: readonly AlertPage[] = [
  { name: home.name, path: home.path, isDescribed: true },
  { name: work.name, path: work.path, isDescribed: false },
  { name: about.name, path: about.path, isDescribed: true },
  { name: contactPage.name, path: contactPage.path, isDescribed: false },
];

// The pages that still have no description, in words, as a sentence names them.
const pagesUndescribed = alertPages.filter((page) => !page.isDescribed);
const countUndescribed = inWords(pagesUndescribed.length);
const namesUndescribed = pagesUndescribed
  .map((page) => page.name)
  .join(" and ");

// The words of one alert of an example: its title and the words under it.
export type AlertWords = {
  title: string;
  text: string;
};

// The color of the main button of an alert: the brand color its status already takes.
export const statusButtonColors = {
  note: "electric-blue",
  success: "deep-tech-purple",
  warning: "innovation-yellow",
  error: "digital-pink",
} as const satisfies Record<StatusName, string>;

export type AlertStatusRow = {
  key: StatusName;
  name: string;
  // What an alert of this status says, in the example.
  words: AlertWords;
  // What the status means, and what it takes.
  description: string;
  code: string;
};

// The four statuses, in the order of the page: four moments of the sample tool.
export const alertStatuses: readonly AlertStatusRow[] = [
  {
    key: "note",
    name: "Note",
    words: {
      title: "Review starts Friday",
      text: `The team goes through the new pages of ${studio.name} together on Friday morning.`,
    },
    description:
      "Plain news about the page that needs no answer. It is the status an alert takes when none is set, and its shape is Electric Blue.",
    code: 'status="note"',
  },
  {
    key: "success",
    name: "Success",
    words: {
      title: "Changes saved",
      text: "Every edit to the Home page is saved, and the whole team sees it now.",
    },
    description:
      "Something finished as planned. The shape takes Deep Tech Purple, and the unseen word Success is read before the title.",
    code: 'status="success"',
  },
  {
    key: "warning",
    name: "Warning",
    words: {
      title: `${countUndescribed} pages have no description`,
      text: `Search results show the first words of the ${namesUndescribed} pages until someone writes one.`,
    },
    description:
      "Nothing is wrong yet, but it may be soon. The shape takes the ink of Innovation Yellow, an amber in the light theme, and it stays rare on a page.",
    code: 'status="warning"',
  },
  {
    key: "error",
    name: "Error",
    words: {
      title: "The contact form can't send",
      text: `Messages from the form are lost until the shared address, ${contact.value}, is set.`,
    },
    description:
      "Something went wrong, and a person has to act. The shape takes Digital Pink, the same ink an error takes in a Field.",
    code: 'status="error"',
  },
];

// The alerts of the actions: one button, two buttons, a link in the words, and closing. Each
// press is read out at the head of the section, as the words of its button promise.
export const alertOnButton = {
  status: "warning",
  words: alertStatuses[2]?.words ?? { title: "", text: "" },
  action: "Write them",
  result: "Opened the descriptions of Work and Contact",
  name: "A button",
  description:
    "One small button under the words, in the color of the status. It starts where the words start, so the eye goes from the title to what can be done.",
  code: "AlertAction",
} as const;

export const alertOnTwoButtons = {
  status: "error",
  words: {
    title: "The contact form can't send",
    text: `Messages from the form are lost until ${contact.value} is set as the address that gets them.`,
  },
  action: "Set address",
  second: "Not now",
  result: "Opened the address of the contact form",
  laterResult: "Kept the contact form as it is",
  name: "Two buttons",
  description:
    "A second action in the ghost look comes first, and the main action stands last in the color of the status, as in every footer. Two is the most an alert holds.",
  code: "AlertAction",
} as const;

export const alertWordsLinked = {
  status: "success",
  title: "Changes saved",
  before:
    "Every edit to the Home page is saved, and the page waits for its last review. Read the ",
  link: "checks before publishing",
  after: " to see what is left.",
  name: "A link in the words",
  description:
    "Where the next step is a place and not an action, a link in the description takes a person there. It is semi-bold and underlined.",
  code: "AlertDescription",
} as const;

// The alert a person can close. The alert has a close button, and the page decides what
// closing does: here the alert gives way to a button that brings it back.
export const alertThatCloses = {
  status: "note",
  words: {
    title: "Review starts Friday",
    text: `The team goes through the pages of ${studio.name} together, and comments are welcome until then.`,
  },
  label: "Close the alert",
  again: "Show the alert again",
  name: "Closing",
  description:
    "A close button stands at the end of the first line. The page keeps whether the alert is shown, and it moves the focus to what takes its place.",
  code: "AlertClose",
} as const;

// The read-out at the head of the actions.
export const alertActionsReadout = {
  label: "Last action",
  closed: "Closed the note about the review",
  shown: "Showed the note about the review again",
} as const;

export type AlertHearing = {
  key: "polite" | "urgent";
  name: string;
  status: StatusName;
  isUrgent: boolean;
  words: AlertWords;
  description: string;
  code: string;
};

// The words over the two alerts of the page that can be heard.
export const alertHearing: readonly AlertHearing[] = [
  {
    key: "polite",
    name: "Polite",
    status: "success",
    isUrgent: false,
    words: {
      title: "Changes saved",
      text: "Every edit to the Home page is saved, and the whole team sees it now.",
    },
    description:
      "By default an alert waits until the screen reader has finished speaking, then reads its words. It suits everything a person doesn't need to hear at once.",
    code: 'role="status"',
  },
  {
    key: "urgent",
    name: "Urgent",
    status: "error",
    isUrgent: true,
    words: {
      title: "The website did not publish",
      text: "The connection dropped, so nothing went live. Try again once the network is back.",
    },
    description:
      "isUrgent makes the alert interrupt the screen reader at once. Only an error a person must act on now earns it, because an interruption costs the person what they were hearing.",
    code: 'role="alert"',
  },
];

// The button under each alert that puts its words into the page again, and the line over what
// a screen reader says.
export const alertAgain = "Say it again";
export const alertHeard = "A screen reader hears";

// The screen of the contact form: an alert above the field it speaks about.
export const alertForm = {
  title: "Contact form",
  text: `Messages that people send from the Contact page of ${studio.name} go to this address.`,
  label: "Send messages to",
  placeholder: contact.placeholder,
  save: "Save address",
  missing: {
    title: "The contact form can't send",
    text: "Messages from the form are lost until an address is set in the field below.",
  },
  saved: {
    title: "Address saved",
    text: "Messages from the contact form now reach the team at the address in the field below.",
  },
  message: `Type the address that gets the messages, such as ${contact.value}.`,
} as const;

// The screen of the example in use: the pages of the website, with a warning above the list.
export const alertScreen = {
  title: "Pages",
  text: `${studio.name} is due on ${studio.due}, and ${editorName} checks every page before it goes live.`,
  action: "Publish website",
  held: `Publishing waits for ${countUndescribed.toLowerCase()} descriptions`,
  alert: alertStatuses[2]?.words ?? { title: "", text: "" },
  write: "Write them",
  written: `Opened the descriptions of ${namesUndescribed}`,
  edit: "Edit",
  ready: "Ready",
  missing: "No description",
  label: "Last action",
} as const;
