// What the Hint pages say about the hint. The classes live with the part. Every word of
// an example is a plain word about an imaginary project, and every number comes from the
// measures of the part.

import type { HintContentProps } from "@pcx.agency/design-system/components/hint";

type Side = NonNullable<HintContentProps["side"]>;

export type HintAction = {
  key: "close" | "more" | "done" | "next";
  // The words of the hint, which are also the `aria-label` of its button.
  label: string;
  description: string;
};

// The buttons with only an icon, and what each one does.
export const hintActions: readonly HintAction[] = [
  {
    key: "done",
    label: "Mark as done",
    description:
      "Marks the page as done, so the team knows it is ready for review.",
  },
  {
    key: "next",
    label: "Next page",
    description: "Opens the page after this one, in the order of the website.",
  },
  {
    key: "more",
    label: "More actions",
    description:
      "Opens a menu with the other actions of the page, such as duplicate.",
  },
  {
    key: "close",
    label: "Close",
    description:
      "Closes the page and goes back to the list of pages of the project.",
  },
];

export type HintPlace = {
  key: Side;
  name: string;
  description: string;
};

// The sides, in the order of the page.
export const hintSides: readonly HintPlace[] = [
  {
    key: "top",
    name: "Top",
    description:
      "Above its trigger, out of the way of the pointer. This is the side it takes without a word.",
  },
  {
    key: "right",
    name: "Right",
    description:
      "At the end of its trigger, for a button in a bar down the left of the window.",
  },
  {
    key: "bottom",
    name: "Bottom",
    description: "Under its trigger, for a button at the top of the window.",
  },
  {
    key: "left",
    name: "Left",
    description:
      "At the start of its trigger, for a button in a bar down the right of the window.",
  },
];

// The words of the button the examples of sides and states show: a button with only an icon,
// the check that marks a page as done, so its hint gives the words it lacks.
export const hintWords = {
  label: "Mark as done",
} as const;

export type HintState = {
  key: "rest" | "open" | "focus" | "disabled";
  name: string;
  description: string;
  code: string;
};

// The states of the trigger and of the hint, in the order of the page.
export const hintStates: readonly HintState[] = [
  {
    key: "rest",
    name: "Rest",
    description:
      "Closed, the hint is not in the page at all. The button with only an icon names itself with its aria-label.",
    code: "aria-label",
  },
  {
    key: "open",
    name: "Open",
    description:
      "While its hint is open, the pointer rests on the button, so it keeps its wash. A touch screen never opens a hint.",
    code: "data-popup-open",
  },
  {
    key: "focus",
    name: "Focus",
    description:
      "From the keyboard, the strong line stands around the trigger, and the hint opens.",
    code: "outline-focus",
  },
  {
    key: "disabled",
    name: "Disabled",
    description:
      "A hint that is turned off never opens, and the button under it still works as it did.",
    code: "disabled",
  },
];
