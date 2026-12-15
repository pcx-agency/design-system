// What the Sheet pages say about the sheet. The classes live with the part. Every number comes
// from the measures of the part, and the words of an example are plain words about an imaginary
// project.

import type { SheetSide } from "@pcx.agency/design-system/components/sheet";
import { sheetMeasures } from "@pcx.agency/design-system/measures/sheet";

import { inWords } from "./opening-facts";
import {
  projectStory,
  storyCounts,
  storyProjects,
  typeName,
} from "./project-story";
import type { Fact } from "./screen";

const { studio, coffee, clinic } = storyProjects;

// The words of the sheet of project details, held open in the figure and the states, and
// opened at each side. Its description fills two lines of the sheet.
export const sheetFigureWords = {
  title: "Project details",
  description: "What the project is, who runs it and where its updates go.",
  close: "Close",
  edit: "Edit details",
};

// The kind of project the story starts with, in the words of the story.
const projectKind =
  projectStory.type.groups
    .flatMap((group) => [...group.choices])
    .find((choice) => choice.value === "website")?.label ?? "";

// The two facts the held sheet has room for, as a list of names and values.
export const sheetFactsHeld: readonly Fact[] = [
  { term: projectStory.type.label, value: "Website" },
  { term: projectStory.team.label, value: projectStory.team.people },
];

// The name of the contact fact in a sheet. A sheet on a phone is narrow, and the long label
// of the story would push the address onto two lines, broken in the middle.
export const contactTerm = "Email";

// The facts a sheet of project details shows, as a list of names and values.
export const sheetDetails: readonly Fact[] = [
  { term: projectStory.name.label, value: projectStory.name.value },
  { term: projectStory.type.label, value: projectKind },
  { term: "Owner", value: studio.lead },
  { term: projectStory.team.label, value: projectStory.team.people },
  { term: projectStory.length.label, value: "Eight weeks" },
  { term: contactTerm, value: projectStory.contact.value },
];

export type SheetSideRow = {
  key: SheetSide;
  name: string;
  description: string;
  code: string;
};

// The four sides, in the order of the page: the default first.
export const sheetSides: readonly SheetSideRow[] = [
  {
    key: "right",
    name: "Right",
    description: `The default: the full height, three quarters wide, at most ${sheetMeasures.width.most} pixels.`,
    code: 'side="right"',
  },
  {
    key: "left",
    name: "Left",
    description:
      "The same size at the start of the window, as the menu of a website on a phone.",
    code: 'side="left"',
  },
  {
    key: "top",
    name: "Top",
    description: `As wide as the window, at most ${sheetMeasures.span} pixels, and never taller than the window less ${sheetMeasures.room} pixels.`,
    code: 'side="top"',
  },
  {
    key: "bottom",
    name: "Bottom",
    description:
      "As wide as the sheet at the top, and its last line keeps clear of the home bar of a phone.",
    code: 'side="bottom"',
  },
];

// The words of the form in a sheet, which edits the project.
export const sheetFormWords = {
  heading: "Project settings",
  trigger: "Edit project",
  title: "Edit project",
  description:
    "Your team and the client see the new name and email on the list at once.",
  cancel: projectStory.change.cancel,
  save: projectStory.change.save,
  line: "The facts your team and the client see. Edit them in a sheet beside the page.",
};

// The projects of the example in use, each with the facts its sheet shows.
export const sheetProjects: readonly {
  name: string;
  type: string;
  owner: string;
  team: string;
  contact: string;
  changed: string;
}[] = [
  {
    name: studio.name,
    type: typeName(studio.type),
    owner: studio.lead,
    team: projectStory.team.people,
    contact: projectStory.contact.value,
    changed: "May 12",
  },
  {
    name: coffee.name,
    type: typeName(coffee.type),
    owner: coffee.lead,
    team: "Two people",
    contact: projectStory.contact.value,
    changed: "May 8",
  },
  {
    name: clinic.name,
    type: typeName(clinic.type),
    owner: clinic.lead,
    team: "Two people",
    contact: projectStory.contact.value,
    changed: "April 30",
  },
];

export const sheetInUseWords = {
  heading: "Projects",
  quiet: `${inWords(sheetProjects.length)} of the ${storyCounts.projects.words} projects of the team, the newest change first.`,
  trigger: "Details",
  description: "What the project is, who runs it and where its updates go.",
  close: "Close",
  open: "Open project",
};

export type SheetStateRow = {
  key: "open" | "focus";
  name: string;
  description: string;
  code: string;
};

// The states a sheet shows, in the order of the page. Closed, it is not in the page, which the
// text of the section says.
export const sheetStates: readonly SheetStateRow[] = [
  {
    key: "open",
    name: "Open",
    description:
      "It stands at its edge of the window, over the scrim, and the page behind it stops scrolling.",
    code: "data-open",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "The focus moves to the first thing a person can reach in it, here Close. From the keyboard, the strong line stands around it.",
    code: "outline-focus",
  },
];
