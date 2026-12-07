// What the Toggle page says about the toggle. The classes themselves live with the part, in
// the design system. The colors and the heights are the button's, so they are read from its
// data and never typed twice.

import type { ToggleProps } from "@pcx-agency/design-system/components/toggle";

import { buttonColors, buttonSizes } from "./button-data";

export const toggleColors = buttonColors;

export type ToggleLook = {
  key: NonNullable<ToggleProps["variant"]>;
  name: string;
  description: string;
};

export const toggleLooks: readonly ToggleLook[] = [
  {
    key: "ghost",
    name: "Ghost",
    description:
      "No line. Quiet letters, with a soft wash of its color under the pointer. Pressed, it is its fill.",
  },
  {
    key: "outline",
    name: "Outline",
    description:
      "A hairline in its own color around it. Pressed, it is its fill inside the ring.",
  },
];

export const toggleSizes = buttonSizes;
