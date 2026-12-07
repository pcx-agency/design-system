// What the Toggle pages say about the toggle and its group. The classes themselves live with
// the parts, in the design system. The colors and the heights are the button's, so they are
// read from its data and never typed twice.

import type { ToggleProps } from "@pcx-agency/design-system/components/toggle";
import type { ToggleGroupProps } from "@pcx-agency/design-system/components/toggle-group";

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

export type ToggleGroupLook = {
  key: NonNullable<ToggleGroupProps["variant"]>;
  name: string;
  description: string;
};

export const toggleGroupLooks: readonly ToggleGroupLook[] = [
  {
    key: "pill",
    name: "Pill",
    description:
      "Pills inside one rounded line in its own color. It has the shape of the switch of the website.",
  },
  {
    key: "outline",
    name: "Outline",
    description:
      "Joined, inside one line in its own color, with a hairline of that color between the items.",
  },
];

// A pill item is shorter than its container by the line and the room inside, on each side.
export const insidePill = 8;

export const toggleGroupSizes = buttonSizes.map((size) => ({
  ...size,
  itemHeight: size.height - insidePill,
}));
