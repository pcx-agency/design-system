// What the Pop-up pages say about the pop-up. The classes live with the part. Every word of
// an example comes from the one story, and every number from the measures of the part.

import type { PopUpContentProps } from "@pcx-agency/design-system/components/pop-up";
import { popUpMeasures as measures } from "@pcx-agency/design-system/measures/pop-up";

import { editorName, nextEditorName, ownerName } from "./project-people";
import { projectStory, storyProjects } from "./project-story";

const { studio, coffee, clinic, travel, recipe, city } = storyProjects;

type Side = NonNullable<PopUpContentProps["side"]>;
type Align = NonNullable<PopUpContentProps["align"]>;

export type PopUpPlace<Key> = {
  key: Key;
  name: string;
  description: string;
};

// The sides, in the order of the page.
export const popUpSides: readonly PopUpPlace<Side>[] = [
  {
    key: "top",
    name: "Top",
    description: `Above its trigger, with its bottom edge ${measures.offset} pixels from it, for a trigger at the foot of the window.`,
  },
  {
    key: "right",
    name: "Right",
    description:
      "At the end of its trigger, level with its start, for a trigger in a bar down the left of the window.",
  },
  {
    key: "bottom",
    name: "Bottom",
    description:
      "Under its trigger, where it has the most room. This is the side it takes without a word.",
  },
  {
    key: "left",
    name: "Left",
    description:
      "At the start of its trigger, level with its start, for a trigger in a bar down the right of the window.",
  },
];

// The alignments, along the edge of the trigger.
export const popUpAligns: readonly PopUpPlace<Align>[] = [
  {
    key: "start",
    name: "Start",
    description:
      "The panel and its trigger share their start edge. This is the alignment it takes without a word.",
  },
  {
    key: "center",
    name: "Center",
    description:
      "The middle of the panel stands under the middle of the trigger.",
  },
  {
    key: "end",
    name: "End",
    description:
      "The panel and its trigger share their end edge, for a trigger at the end of a bar or a row.",
  },
];

// The words of the panel the examples open: the share panel of the project, with its link.
export const popUpWords = {
  trigger: "Share",
  title: "Share this project",
  description:
    "Anyone with the link can see every page and leave a comment on it.",
  copy: "Copy link",
  close: "Close",
} as const;

export type ProjectValue = {
  key: "address" | "contact" | "lead" | "due";
  label: string;
  value: string;
  // The panel that edits the value: its title, and what a change does.
  title: string;
  description: string;
  type: "text" | "email";
};

// The details of the project a pop-up edits, one value each.
export const projectValues: readonly ProjectValue[] = [
  {
    key: "address",
    label: projectStory.address.label,
    value: `${projectStory.address.value}${projectStory.address.after}`,
    title: "Change website address",
    description:
      "The address people type to reach the website once it goes live.",
    type: "text",
  },
  {
    key: "contact",
    label: projectStory.contact.label,
    value: projectStory.contact.value,
    title: "Change contact email",
    description:
      "Every update on the project and every note from the client arrives here.",
    type: "email",
  },
  {
    key: "lead",
    label: "Lead",
    value: ownerName,
    title: "Change lead",
    description:
      "The lead answers for the project and signs off each page before it goes live.",
    type: "text",
  },
  {
    key: "due",
    label: "Due date",
    value: studio.due,
    title: "Change due date",
    description: "The team plans the work of each week back from this day.",
    type: "text",
  },
];

export type ProjectState = "Draft" | "In review" | "Live";

// The states a list of projects is filtered by, and the projects of the list.
export const projectStates: readonly ProjectState[] = [
  "Draft",
  "In review",
  "Live",
];

export const projectsToFilter: readonly {
  name: string;
  lead: string;
  state: ProjectState;
}[] = [
  { name: studio.name, lead: ownerName, state: "In review" },
  { name: coffee.name, lead: editorName, state: "Live" },
  { name: clinic.name, lead: nextEditorName, state: "Draft" },
  { name: travel.name, lead: editorName, state: "In review" },
  { name: recipe.name, lead: ownerName, state: "Draft" },
  { name: city.name, lead: nextEditorName, state: "Live" },
];

export type PopUpState = {
  key: "rest" | "open" | "focus" | "disabled";
  name: string;
  description: string;
  code: string;
};

// The states of the trigger and of the panel, in the order of the page.
export const popUpStates: readonly PopUpState[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "Closed, the panel is not in the page at all. Its trigger is any element that takes a press, a button here.",
    code: "aria-expanded",
  },
  {
    key: "open",
    name: "Open",
    description:
      "While its panel is open, the trigger keeps the wash it has under the pointer. Enter or Space opens it too, and the focus moves into the panel.",
    code: "data-popup-open",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the trigger, and Enter or Space opens its panel.",
    code: "outline-focus",
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "A trigger that can't be used now is half as strong and takes no press, so its panel never opens.",
    code: "disabled",
  },
];
