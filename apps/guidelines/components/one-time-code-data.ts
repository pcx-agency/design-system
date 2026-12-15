// What the One-time code page says about the part. The classes themselves live with the part,
// in the design system. The code of the examples is the one the studio would receive: six
// digits, sent to the shared address of the story.

import { oneTimeCodeMeasures } from "@pcx.agency/design-system/measures/one-time-code";

import { projectStory } from "./project-story";

export { oneTimeCodeMeasures };

export const confirmation = {
  label: "Confirmation code",
  length: 6,
  // The code of the examples. Every number a part of it makes is even, so it reads the same
  // on every page.
  value: "826840",
  // A code that is not complete yet, for a state.
  partial: "82",
  // The first digits of a code, for a state that is cut off.
  cutOff: "826",
  address: projectStory.contact.value,
} as const;

export type OneTimeCodeGroupEntry = {
  key: string;
  name: string;
  // How many characters stand in each group.
  groups: readonly number[];
  description: string;
  code: string;
};

export const oneTimeCodeGroups: readonly OneTimeCodeGroupEntry[] = [
  {
    key: "one",
    name: "One group",
    groups: [confirmation.length],
    description:
      "All six characters stand edge on edge and share their lines, so the code reads as one box with round corners at its two ends.",
    code: "<OneTimeCodeGroup>",
  },
  {
    key: "two",
    name: "Two groups",
    groups: [3, 3],
    description:
      "A separator of eight pixels, in the quiet line, parts the two groups, the way a code is read aloud. A screen reader passes it by.",
    code: "<OneTimeCodeSeparator />",
  },
];

export type OneTimeCodeState = {
  key: "rest" | "focus" | "filled" | "disabled";
  name: string;
  description: string;
  code: string;
  value: string;
  // The character under the keyboard, for a state that is only a picture.
  focusAt?: number;
  isDisabled: boolean;
};

export const oneTimeCodeStates: readonly OneTimeCodeState[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "An empty character shows only its line, in Slate, the color of quiet lines, which reaches three to one against the ground in both themes.",
    code: "border-field-line",
    value: "",
    isDisabled: false,
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "The whole code takes the strong line of the focus color around it, as the Input does. The character under the keyboard shows the caret on a quiet field of the same color.",
    code: "outline-focus",
    value: confirmation.partial,
    focusAt: confirmation.partial.length,
    isDisabled: false,
  },
  {
    key: "filled",
    name: "Filled",
    description:
      "A character that holds a digit shows it in the code font, in the ink. Base UI marks it, and marks every character once the code is complete.",
    code: "data-filled",
    value: confirmation.value,
    isDisabled: false,
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "The whole code turns half as strong, takes no press and no focus, and its digits can't be changed.",
    code: "disabled",
    value: confirmation.cutOff,
    isDisabled: true,
  },
];

export const oneTimeCodeStatus = {
  key: "error",
  name: "Error",
  description:
    "Inside a Field, an error marks every character, and each line turns to the ink of an error. Outside a Field, aria-invalid on the part does the same. A mark and words say it too.",
  code: 'status="error"',
  message: "The code is not the one we sent. Check it and try again.",
} as const;
