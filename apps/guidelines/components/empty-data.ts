// What the Empty pages say about the empty place. The classes live with the part, and every
// number comes from its measures. The words are those of the sample project: sample words,
// not the words of PCX.

import { emptyMeasures as measures } from "@pcx.agency/design-system/measures/empty";

import { storyCounts, storyProjects } from "./project-story";
import { readoutWords } from "./readout-words";

const { studio } = storyProjects;

export type EmptyLook = {
  key: "plain" | "outline";
  name: string;
  description: string;
  code: string;
  // The words of the place the row shows, and its action.
  title: string;
  text: string;
  action: string;
};

// The looks of an empty place, in the order of the page. Each is a place of the sample tool
// that has nothing in it yet, with its tile in Electric Blue, the default.
export const emptyLooks: readonly EmptyLook[] = [
  {
    key: "plain",
    name: "Plain",
    description: `A centered column with no frame, ${measures.room.vertical} pixels above and below. It suits a place that already has a line or a block around it, such as a screen with a head.`,
    code: "Empty",
    title: "No pages yet",
    text: `Pages you add to ${studio.name} appear here, so your team can read each one before it goes live.`,
    action: "Add a page",
  },
  {
    key: "outline",
    name: "Outline",
    description: `A dashed hairline in the quiet line stands around the place, dashed because nothing is there yet. The corner is the corner of a control, and the room inside is the same ${measures.room.vertical} pixels.`,
    code: 'variant="outline"',
    title: "No layouts yet",
    text: `Layouts of each page of ${studio.name} stand here as pictures, for the client to see.`,
    action: "Add a layout",
  },
];

export type EmptyColor = {
  key: "deep-tech-purple" | "innovation-yellow" | "digital-pink";
  name: string;
  description: string;
  // The words of the place the row shows.
  title: string;
  text: string;
  // The second action, where the place has one, and the main action.
  second?: string;
  main: string;
};

// The brand colors of the tile, each in the place of the sample tool whose role it has. Electric
// Blue, the default, stands in every other place of the page.
export const emptyColors: readonly EmptyColor[] = [
  {
    key: "deep-tech-purple",
    name: "Deep Tech Purple",
    description:
      "The color of the frame. It suits the first place of the tool, before the team has started a single project for a client.",
    title: "No projects yet",
    text: "Projects the team starts for a client stand here, each with its pages, its files and its due day.",
    main: "New project",
  },
  {
    key: "innovation-yellow",
    name: "Innovation Yellow",
    description:
      "The color of a point, such as a due day, and the rare one. It suits a list of projects that a filter of the days has left empty.",
    title: "Nothing is due this week",
    text: "No project of the team is due in the next seven days, so it has time to plan the next one.",
    second: "See all projects",
    main: "New project",
  },
  {
    key: "digital-pink",
    name: "Digital Pink",
    description:
      "The color of an error and of what needs a look. It suits a place that failed to load, with the action that tries again.",
    title: "The pages failed to load",
    text: `The list of pages of ${studio.name} did not arrive. Check the connection, then try again.`,
    main: "Try again",
  },
];

// The words of the example of a search: the projects of the team, filtered by what is typed.
// The short empty text is the same on one line, for the figure of the page.
export const filterWords = {
  title: "Projects",
  line: `Type a name to filter the ${storyCounts.projects.words} projects of the team.`,
  label: "Search projects",
  query: "Florist",
  readout: "Projects shown",
  none: readoutWords.none,
  empty: {
    title: "No projects found",
    text: "No project of the team matches that search. Try another name, or clear the search.",
    short: "No project of the team matches that search.",
    action: "Clear the search",
  },
} as const;

// The words of the screen of the comments in use.
export const commentWords = {
  title: "Comments",
  line: `What your team and the client say about each page of ${studio.name}.`,
  invite: "Invite your team",
  label: "Last action",
  none: readoutWords.none,
  empty: {
    title: "No comments yet",
    text: `Comments on a page of ${studio.name} show up here, each with the name of its author.`,
    copy: "Copy the invite link",
    add: "Add a comment",
  },
} as const;
