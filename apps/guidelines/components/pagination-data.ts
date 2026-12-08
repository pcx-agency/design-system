// What the Pagination pages say about the pagination. The classes live with the part. Every
// number comes from the measures of the part, and the words are those of a project list that a
// person pages through.

import { inWords } from "./opening-facts";
import { projectPeople } from "./project-people";
import { pastProjects, projectStory } from "./project-story";

// A place in a run: a page number, or null for the pages that were left out.
export type PlaceForPagination = number | null;

// The run of pages that an example shows. The part draws no range of its own, so the caller
// decides, and this is one way: five places between previous and next, so the run is as wide
// on a phone as it is anywhere. Few pages show all of them. Near an end, the run shows three
// pages at that end, three dots and the other end. Elsewhere, the first page, three dots, the
// current page, three dots and the last page.
export const rangeForPagination = function rangeForPagination(
  current: number,
  total: number,
): readonly PlaceForPagination[] {
  if (total <= 5) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }
  if (current <= 3) {
    return [1, 2, 3, null, total];
  }
  if (current >= total - 2) {
    return [1, null, total - 2, total - 1, total];
  }
  return [1, null, current, null, total];
};

// The run that every example with many pages walks through.
export const countForPagination = 12;

// The words a read-out says for the page a person is on. The page can be odd, so it is in
// words, and the total follows it, so the line reads the same way on every page ("Page three
// of twelve").
export const readoutForPagination = function readoutForPagination(
  page: number,
  total: number,
) {
  return `Page ${inWords(page).toLowerCase()} of ${inWords(total).toLowerCase()}`;
};

// A project of the list in use: its name, the person who looks after it, and its state.
export type ProjectForPagination = {
  name: string;
  owner: string;
  state: string;
};

const owners = projectPeople.map((person) => person.name);
const states = ["In review", "Live", "Draft", "Live", "In review"];

// The list of projects for the example in use, in pages of four: the six of the story and
// fourteen more, so the list has five pages. Each has an owner from the team and a state.
export const projectsForPagination: readonly ProjectForPagination[] = [
  ...projectStory.search.projects,
  pastProjects.garden.name,
  pastProjects.bike.name,
  "Music school",
  "Art gallery",
  "Bakery orders",
  "Yoga studio",
  "Hotel booking",
  "Book club",
  "Dental clinic",
  "Farm market",
  "Language school",
  "Pet groomer",
  "Film festival",
  "Climbing gym",
].map((name, index) => ({
  name,
  owner: owners[index % owners.length] ?? "",
  state: states[index % states.length] ?? "",
}));
export const sizeForPagination = 4;

export type StateForPagination = {
  key: string;
  name: string;
  description: string;
  code: string;
};

// The states of a link, in the order of the page.
export const statesForPagination: readonly StateForPagination[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "The number stands in the ink with no fill, in the ghost look of a button, so the current page is the one that stands out.",
    code: "ghost",
  },
  {
    key: "hover",
    name: "Hover",
    description:
      "Under the pointer a wash of the ink stands behind the number that a press would open.",
    code: "hover:bg-(color:--button-ink)/10",
  },
  {
    key: "current",
    name: "Current",
    description:
      "The page a person is on takes the filled look in Electric Blue, and a screen reader hears that it is the current page.",
    code: 'aria-current="page"',
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the link, with the round corner of a button and room around its box.",
    code: "outline-focus",
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "It stands half as strong, and without an address it takes no focus and no press. A screen reader says its name and that it is unavailable.",
    code: "no href",
  },
];
