// What the Marker page says about the Marker. The classes themselves live with the Marker, in
// the design system.

import type {
  MarkerColor,
  MarkerForm,
} from "@pcx-agency/design-system/components/marker";

import { pagesIn, projectStates, storyProjects } from "./project-story";

export type MarkerColorEntry = {
  key: MarkerColor;
  name: string;
  note: string;
  // The project of the story that the example of the color names.
  project: (typeof storyProjects)[keyof typeof storyProjects];
};

// The four brand colors and Slate, each with what the page says about it and the project its
// example names.
export const markerColorList: readonly MarkerColorEntry[] = [
  {
    key: "deep-tech-purple",
    name: "Deep Tech Purple",
    note: "Its ink draws the line and the wash. A wash of its fill would read grey.",
    project: storyProjects.studio,
  },
  {
    key: "electric-blue",
    name: "Electric Blue",
    note: "Its ink draws the line, and its fill draws the wash.",
    project: storyProjects.coffee,
  },
  {
    key: "digital-pink",
    name: "Digital Pink",
    note: "Its ink draws the line, and its fill draws the wash.",
    project: storyProjects.clinic,
  },
  {
    key: "innovation-yellow",
    name: "Innovation Yellow",
    note: "Its ink draws the line, and its fill draws the wash.",
    project: storyProjects.travel,
  },
  {
    key: "slate",
    name: "Slate",
    note: "The muted ink draws the line, and the well draws the wash. It marks words without a brand color.",
    project: storyProjects.recipe,
  },
];

export type MarkerFormEntry = {
  key: MarkerForm;
  name: string;
  description: string;
};

export const markerForms: readonly MarkerFormEntry[] = [
  {
    key: "running",
    name: "Running",
    description:
      "For words inside a sentence. It follows the words over the line breaks, and each line keeps its own corners.",
  },
  {
    key: "tight",
    name: "Tight",
    description:
      "For display type. It keeps to one line, and its box hugs the letters, so it never meets the line above.",
  },
  {
    key: "square",
    name: "Square",
    description:
      "For one letter. The box is a square, and the letter stands in its middle.",
  },
];

const { studio } = storyProjects;
const inReview = pagesIn(projectStates.review).map((page) => page.name);
const drafts = pagesIn(projectStates.draft).map((page) => page.name);

// The words of the weekly summary in use: a sentence before the marked words, the marked words,
// and the rest of the paragraph after them.
export const markerSummary = {
  title: "This week",
  line: `What changed on the ${studio.name}, for the client.`,
  before: `The ${studio.name} goes live on ${studio.due}. Before then, `,
  marked: `the client reviews the ${inReview.join(" and ")} pages`,
  after: `. The ${drafts.join(" and ")} pages are still drafts, and ${studio.lead} shares them once they are ready.`,
} as const;
