// What the Collapsible pages say about the collapsible. The part has no look, so the pages show
// its motion and its words. Every word of an example comes from the one story, and every number
// from the measures of the part.

import { ownerName } from "./project-people";
import { projectStory, storyProjects } from "./project-story";
import type { Fact } from "./screen";

const { name, type, contact, team, address, length, access } = projectStory;

const { studio, coffee, clinic, recipe, travel, city } = storyProjects;

// The project the details example shows: its name, its kind and its state.
export const detailsProject = {
  name: name.value,
  about: `${type.groups[0].choices[0].label} for a team of ${team.words}, started on May 4`,
  state: "In progress",
} as const;

// The details of the project, as terms and what they hold. The first ones always stand in the
// list, and the rest wait in the panel, in the same list, still in the HTML.
export const factsShown: readonly Fact[] = [
  { term: type.label, value: type.groups[0].choices[0].label },
  { term: "Owner", value: ownerName },
  { term: "Due date", value: studio.due },
];

export const factsHeld: readonly Fact[] = [
  { term: contact.label, value: contact.value },
  {
    term: address.label,
    value: `${address.before}${address.value}${address.after}`,
  },
  { term: length.label, value: `${length.value} ${length.unit}` },
  { term: access.label, value: access.choices[1].label },
];

// The words of the trigger of a list, closed and open.
export const listTriggerWords = {
  closed: "Show more",
  open: "Show fewer",
} as const;

export type CollapsibleProject = {
  name: string;
  state: string;
  changed: string;
};

// The projects of the list: the first ones always stand there, and the rest wait in the panel.
export const projectsShown: readonly CollapsibleProject[] = [
  { name: studio.name, state: "In review", changed: "May 14" },
  { name: coffee.name, state: "In progress", changed: "May 12" },
  { name: clinic.name, state: "In progress", changed: "May 10" },
];

export const projectsHeld: readonly CollapsibleProject[] = [
  { name: recipe.name, state: "Draft", changed: "April 28" },
  { name: travel.name, state: "On hold", changed: "April 18" },
  { name: city.name, state: "Draft", changed: "March 30" },
];

export type CollapsibleState = {
  key: string;
  name: string;
  description: string;
  code: string;
};

// The states of the collapsible, in the order of the page.
export const collapsibleStates: readonly CollapsibleState[] = [
  {
    key: "closed",
    name: "Closed",
    description:
      "The panel has no height, but its words stay in the HTML. The trigger tells a screen reader so with aria-expanded.",
    code: "defaultOpen={false}",
  },
  {
    key: "open",
    name: "Open",
    description:
      "The panel takes the height of its words. The trigger says aria-expanded true, and names its panel.",
    code: "defaultOpen",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "The trigger is whatever the caller renders, so it draws its own focus outline. A Button draws the strong line in the focus color.",
    code: "focus-visible",
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "The trigger takes no press, and the panel keeps the state it had. A Button is drawn half as strong.",
    code: "disabled",
  },
];

// The words of the trigger of the small panels, in the figure and the states.
export const detailsTriggerWords = "Project details";

// The few facts the small panels hold.
export const factsBrief: readonly Fact[] = [
  { term: type.label, value: type.groups[0].choices[0].label },
  { term: team.label, value: team.people },
];
