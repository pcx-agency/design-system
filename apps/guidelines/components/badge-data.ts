// What the badge page says about the badge. The classes themselves live with the badge, in the
// design system.

import type { BadgeProps } from "@pcx.agency/design-system/components/badge";
import { badgeMeasures as measures } from "@pcx.agency/design-system/measures/badge";

import { partColors } from "./part-colors";
import type { PartColor } from "./part-colors";
import { projectStates, storyProjects } from "./project-story";

type ColorKey = PartColor["key"];

// What the page says about each color.
const notes: Record<ColorKey, string> = {
  "deep-tech-purple":
    "The ink of Deep Tech Purple, or its fill in the solid look.",
  "electric-blue": "The ink of Electric Blue, or its fill in the solid look.",
  "digital-pink": "The ink of Digital Pink, or its fill in the solid look.",
  "innovation-yellow":
    "The ink of Innovation Yellow, or its fill in the solid look.",
  "ink":
    "The ink of the theme: light in the dark theme, dark in the light one.",
  "dark-ink": "The dark ink in every theme, for a light field.",
  "light-ink": "The light ink in every theme, for a dark field.",
};

// The colors are the ones every part takes. Only the note is the badge's own.
export type BadgeColor = PartColor;

export const badgeColors: readonly BadgeColor[] = partColors.map((entry) => ({
  ...entry,
  note: notes[entry.key],
}));

export type BadgeLook = {
  key: NonNullable<BadgeProps["variant"]>;
  name: string;
  description: string;
};

export const badgeLooks: readonly BadgeLook[] = [
  {
    key: "outline",
    name: "Outline",
    description: `A hairline in the ink at ${measures.strength} percent, and no field.`,
  },
  {
    key: "soft",
    name: "Soft",
    description: `No line, a field of ink at ${measures.washes.quiet} percent.`,
  },
  {
    key: "solid",
    name: "Solid",
    description: "The fill of the color, with the letters made for it.",
  },
];

export type BadgeSize = {
  key: NonNullable<BadgeProps["size"]>;
  name: string;
  // The height of the badge, in pixels. Each one is a multiple of the unit of space.
  height: number;
  description: string;
};

export const badgeSizes: readonly BadgeSize[] = [
  {
    key: "default",
    name: "Default",
    height: measures.heights.default,
    description: "Beside text, or in a row of facts.",
  },
  {
    key: "large",
    name: "Large",
    height: measures.heights.large,
    description: "Under a title, where a label stands alone.",
  },
];

// A state a project of the team can be in: in progress, in review or done.
export type ProjectState =
  | typeof projectStates.progress
  | typeof projectStates.review
  | typeof projectStates.done;

// What the button of a row says in each state of its project, and the state it moves the project
// to: a project in progress goes to review, a project in review is approved and done, and a
// project that is done can be opened again.
export const projectSteps: Record<
  ProjectState,
  { action: string; next: ProjectState }
> = {
  [projectStates.progress]: {
    action: "Send for review",
    next: projectStates.review,
  },
  [projectStates.review]: { action: "Approve", next: projectStates.done },
  [projectStates.done]: { action: "Reopen", next: projectStates.progress },
};

// The words of the list of projects in use.
export const projectListWords = {
  title: "Projects",
  line: "Every project the team runs, the one due first at the top.",
  label: "Last change",
} as const;

// What the read-out says once a project has moved, such as "Studio website is in review".
export const projectMoved = function projectMoved(
  name: string,
  state: ProjectState,
) {
  return `${name} is ${state.toLowerCase()}`;
};

export type ProjectForBadge = {
  name: string;
  // The day it is due and the person who leads it, under its name.
  line: string;
  // The state the story gives it.
  state: ProjectState;
};

// The projects the team runs, the one due first at the top.
export const projectsForBadge: readonly ProjectForBadge[] = Object.values(
  storyProjects,
).map((project) => ({
  name: project.name,
  line: `Due ${project.due}, led by ${project.lead}`,
  state: project.state,
}));
