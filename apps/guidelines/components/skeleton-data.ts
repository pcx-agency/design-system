// What the Skeleton page says about the skeleton. The classes themselves live with the part, in
// the design system. The projects and the people of the examples come from the story, so the
// rows that wait and the rows that arrive show the same words.

import { avatarPeople } from "./avatar-data";
import type { AvatarPerson } from "./avatar-data";
import { storyProjects } from "./project-story";

const { studio, coffee, clinic, travel } = storyProjects;
const [owner, editor, nextEditor] = avatarPeople;

export type ProjectLine = {
  key: string;
  name: string;
  // The day the project is due, such as "June 12".
  due: string;
  // Who looks after the project, as the Avatar page draws the person.
  person: AvatarPerson;
};

// The projects the rows show, the one due first at the top. The figure takes the first three.
export const projectLines: readonly ProjectLine[] = [
  { key: "studio", name: studio.name, due: studio.due, person: owner },
  { key: "coffee", name: coffee.name, due: coffee.due, person: editor },
  { key: "clinic", name: clinic.name, due: clinic.due, person: nextEditor },
  { key: "travel", name: travel.name, due: travel.due, person: owner },
];

export const figureLines = projectLines.slice(0, 3);

// How long the list of the "In use" example waits before its rows arrive, in milliseconds. A
// real wait is as long as the network makes it.
export const loadingTime = 1600;

// How long the rows stay before the fields take their place, in milliseconds: a wait shorter
// than this shows nothing at all.
export const skeletonDelay = 400;

// The three shapes of the page, each with the code that gives a skeleton its size.
export type Shape = {
  key: string;
  name: string;
  description: string;
  code: string;
};

export const shapes: readonly Shape[] = [
  {
    key: "line",
    name: "Line of words",
    description:
      "A line stands as tall as the text it replaces, less four pixels of air, so two lines never touch. Its width is the width the words are expected to take.",
    code: "h-4 w-28",
  },
  {
    key: "circle",
    name: "Circle",
    description:
      "The place of a person's picture is a circle of the same size as the picture, with the round corner of a pill. The avatar beside it holds the letters of the person.",
    code: "size-10 rounded-pill",
  },
  {
    key: "block",
    name: "Block",
    description:
      "A block has the box of what arrives, such as a button of the same width and the same height of forty pixels, so the rows around it keep their places.",
    code: "h-10 w-32",
  },
];
