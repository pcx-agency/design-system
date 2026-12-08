// What the Check box page says about the check box. The classes themselves live with the part, in
// the design system. The colors are the ones every part takes.

import { measuresForCheck as measures } from "@pcx-agency/design-system/measures/check";

import { focusHeld } from "./focus-held";
import { partColors } from "./part-colors";
import { projectStory } from "./project-story";

export const colorsForCheck = partColors;

export type StateForCheck = {
  key: string;
  name: string;
  description: string;
  code: string;
  // The classes that hold the box in this state, so the state shows without a pointer.
  held: string;
  isChecked: boolean;
  isIndeterminate: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
};

const none = {
  held: "",
  isChecked: false,
  isIndeterminate: false,
  isDisabled: false,
  isInvalid: false,
};

export const statesForCheck: readonly StateForCheck[] = [
  {
    ...none,
    key: "off",
    name: "Off",
    description: `A clear box inside a line in the ink of its color. Under the pointer the ground takes that ink at ${measures.wash} percent.`,
    code: "data-unchecked",
  },
  {
    ...none,
    key: "on",
    name: "On",
    description:
      "The box is its fill, with a line in the ink of its color and a check in the ink of the fill. Under the pointer the fill is the strong one.",
    code: "data-checked",
    isChecked: true,
  },
  {
    ...none,
    key: "indeterminate",
    name: "Indeterminate",
    description:
      "For a box that stands over other boxes, when only some of them are on. The same fill, with a dash in place of the check.",
    code: "indeterminate",
    isIndeterminate: true,
  },
  {
    ...none,
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the box in the focus color, outside its own line.",
    code: "outline-focus",
    held: focusHeld,
  },
  {
    ...none,
    key: "disabled-off",
    name: "Disabled, off",
    description: "Half as strong, and it takes no press.",
    code: "disabled",
    isDisabled: true,
  },
  {
    ...none,
    key: "disabled-on",
    name: "Disabled, on",
    description: "The same half strength, with its fill and its check.",
    code: "disabled",
    isDisabled: true,
    isChecked: true,
  },
];

// A status never leans on color alone: the line, a mark and words carry it together.
export const statusesForCheck: readonly ((typeof statesForCheck)[number] & {
  message: string;
})[] = [
  {
    ...none,
    key: "error",
    name: "Error",
    description:
      "The whole box takes the error color, on or off: its line, and when it is on, its fill and its check. No part of it keeps its own color. A mark and words say it too, because a color is never the only sign.",
    code: "aria-invalid",
    message: "Choose at least one update to get by email.",
    isInvalid: true,
  },
];

// The rows of the notifications screen: the shared words of the story, each with a second line
// that says when the email is sent. The box on top sets all of them at once.
const { updates } = projectStory;

const whenSent: Record<(typeof updates.choices)[number]["value"], string> = {
  review: "A draft page of the website waits for your notes.",
  comment: "A person on the team writes a note beside a page of the website.",
  live: "Sent once only, on the day the website opens.",
};

export const updatesForCheck = {
  label: updates.label,
  all: {
    label: updates.all,
    description: "Turns every update below on or off at once.",
  },
  choices: updates.choices.map((choice) => ({
    value: choice.value,
    label: choice.label,
    description: whenSent[choice.value],
  })),
};
