// What the Button page says about the button. The classes themselves live with the button,
// in the design system.

import type { ButtonProps } from "@pcx.agency/design-system/components/button";

import { partColors } from "./part-colors";

// The button takes every color of the parts.
export const buttonColors = partColors;

export type ButtonLook = {
  key: NonNullable<ButtonProps["variant"]>;
  name: string;
  description: string;
};

export const buttonLooks: readonly ButtonLook[] = [
  {
    key: "default",
    name: "Default",
    description: "The main action of a view, on a fill.",
  },
  {
    key: "secondary",
    name: "Secondary",
    description: "A second action, on a soft fill of its own color.",
  },
  {
    key: "outline",
    name: "Outline",
    description: "A quiet action, inside a line.",
  },
  {
    key: "ghost",
    name: "Ghost",
    description:
      "The quietest action, with a soft fill only under the pointer.",
  },
  {
    key: "link",
    name: "Link",
    description: "An action that reads as a link.",
  },
];

export type ButtonSize = {
  key: "small" | "default" | "large";
  name: string;
  // The height of the button, in pixels. Each one is a multiple of the unit of space.
  height: number;
  description: string;
};

export const buttonSizes: readonly ButtonSize[] = [
  {
    key: "small",
    name: "Small",
    height: 32,
    description: "In a toolbar, a table or any tight row where room is short.",
  },
  {
    key: "default",
    name: "Default",
    height: 40,
    description: "The size for every other place, such as forms and dialogs.",
  },
  {
    key: "large",
    name: "Large",
    height: 48,
    description:
      "The one main action at the top of a page, such as a home page.",
  },
];

// The words of the settings screen the In use section shows: the name of the project, which
// the main action saves and the ghost action puts back, and the row that deletes the project.
export const inUseForButton = {
  text: "The name of the project, and the way to delete it with all it holds.",
  deleteName: "Delete the project",
  readout: "Last action",
  saved: "Changes saved",
  undone: "Changes undone",
} as const;
