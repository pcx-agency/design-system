// What the Spinner page says about the spinner. The drawing lives with the part, and every
// number comes from its measures and from the measures of the Button. The words are the words
// of the sample project.

import { buttonMeasures } from "@pcx-agency/design-system/measures/button";
import { spinnerMeasures } from "@pcx-agency/design-system/measures/spinner";

import { ownerName } from "./project-people";
import { projectStory, storyCounts, storyProjects } from "./project-story";

export type SpinnerSize = {
  key: keyof typeof spinnerMeasures.sizes;
  name: string;
  // The size of the ring, in pixels.
  height: number;
  // The class that sets it, written out in full so Tailwind finds it.
  className: string;
  description: string;
};

// The sizes of the page, each in the place it suits.
export const spinnerSizes: readonly SpinnerSize[] = [
  {
    key: "small",
    name: "Small",
    height: spinnerMeasures.sizes.small,
    className: "size-4",
    description:
      "Beside the small style, at the end of a row of a list, such as a file still on its way. It is the size the spinner has when nothing sets one.",
  },
  {
    key: "default",
    name: "Medium",
    height: spinnerMeasures.sizes.default,
    className: "size-5",
    description:
      "Beside the body style, such as the foot of a list that waits for its next rows, under the rows that already arrived.",
  },
  {
    key: "large",
    name: "Large",
    height: spinnerMeasures.sizes.large,
    className: "size-6",
    description:
      "Beside a heading, where a whole block of the page waits for its content, such as a project that opens.",
  },
];

const { studio, coffee, clinic } = storyProjects;

// The rows of files at the small size: one already uploaded, one still on its way.
export const spinnerFiles = [
  {
    name: "project-brief.pdf",
    line: "Added on Monday",
    end: "Uploaded",
    isWaiting: false,
  },
  {
    name: "home-layout.png",
    line: "Added just now",
    end: "Uploading",
    isWaiting: true,
  },
] as const;

// The rows of projects at the medium size, over the foot that waits for the next ones.
export const spinnerProjectRows = [
  { name: studio.name, due: `Due ${studio.due}` },
  { name: coffee.name, due: `Due ${coffee.due}` },
] as const;
export const moreProjectsWords = "Loading more projects";

// The block of a project that opens, at the large size.
export const spinnerOpeningProject = {
  title: `Opening ${clinic.name}`,
  line: "The pages, the files and the comments of the project are on their way.",
} as const;

export type SpinnerButton = {
  key: "small" | "default" | "large";
  name: string;
  // The size the button gives the spinner, as it gives every mark inside it.
  ring: number;
  description: string;
};

// The button at each size, waiting while it saves, with the spinner before its word.
export const spinnerButtons: readonly SpinnerButton[] = [
  {
    key: "small",
    name: "Small button",
    ring: buttonMeasures.icon.small,
    description:
      "For the head of a screen, such as the list of pages. The ring is the size of the icons of a small button.",
  },
  {
    key: "default",
    name: "Default button",
    ring: buttonMeasures.icon.default,
    description:
      "For the end of a form. The button grows the ring with it, so a spinner needs no size class of its own here.",
  },
  {
    key: "large",
    name: "Large button",
    ring: buttonMeasures.icon.large,
    description:
      "For the one action of a page, such as sending the project brief. The word says what is under way.",
  },
];

// The word of a button while it saves.
export const savingWord = "Saving";

// The places that wait, each a moment of the sample tool.
export const spinnerPlaces = {
  list: {
    name: "A list that loads",
    description:
      "The spinner stands in the middle of the room the list will take, with a sentence under it that says what is coming. The rows then take that room, so nothing under the list jumps.",
    code: 'className="size-6"',
    title: "Projects",
    line: "Every project of the studio, the one due first at the top.",
    words: `Loading the ${storyCounts.projects.words} projects of the studio`,
  },
  search: {
    name: "A search that looks",
    description:
      "While the tool looks for the projects that match, the spinner stands at the end of the field, where the eyes of a person already are. The rows change once the answer arrives.",
    code: 'align="inline-end"',
    label: projectStory.search.label,
    placeholder: projectStory.search.placeholder,
    // The name already typed when the page opens, while the tool still looks for it.
    typed: "Studio",
    looking: "Looking for the projects that match",
    none: "No project of the studio has this name.",
    // How long the sample tool takes to answer, in milliseconds.
    wait: 800,
  },
  row: {
    name: "A row that saves",
    description:
      "A setting saves the moment it changes. The spinner and a word stand at the end of its row while it saves, and then the word says that it is saved.",
    code: '<Spinner label="" />',
    saving: "Saving",
    saved: "Saved",
    // How long the sample tool takes to save, in milliseconds.
    wait: 1200,
  },
} as const;

// The settings of the row that saves.
export const spinnerSettings = [
  {
    key: "update",
    name: "Weekly update",
    line: `The progress of the project goes to ${projectStory.contact.value} each Monday.`,
    isOn: true,
  },
  {
    key: "comments",
    name: "Comments by email",
    line: "A message each time a person of the team comments on a page.",
    isOn: false,
  },
] as const;

// The count of the pages of the website, as the first word of a line or a fact.
const pagesInWords =
  storyCounts.pages.words.charAt(0).toUpperCase() +
  storyCounts.pages.words.slice(1);

// The screen of the section in use: the website of the project on the day it goes live for the
// first time, published with one press.
export const spinnerPublish = {
  title: studio.name,
  before: `The ${storyCounts.pages.words} pages of the website wait to go live for the first time.`,
  after: "Every page is live, and nothing waits to be published.",
  action: "Publish",
  busy: "Publishing",
  facts: [
    { term: "Address", value: "studio.example" },
    { term: "Pages", value: pagesInWords },
    { term: "Last preview", value: `Monday, by ${ownerName}` },
  ],
  // The label of the read-out beside the screen.
  stateTerm: "State",
  waiting: "A draft, not live yet",
  publishing: `Publishing ${storyCounts.pages.words} pages`,
  done: "Live, published just now",
  // How long the sample tool takes to publish, in milliseconds.
  wait: 1600,
} as const;
