// What the Toggle page says about the toggle. The classes themselves live with the part, in the
// design system. The colors are the ones every part takes, and the heights are the button's, so
// they are read and never typed twice.

import type { ToggleProps } from "@pcx-agency/design-system/components/toggle";

import { buttonSizes } from "./button-data";
import { partColors } from "./part-colors";

export const toggleColors = partColors;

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
      "Quiet letters with no line, and a soft wash of its color under the pointer. Pressed, the toggle takes its fill.",
  },
  {
    key: "outline",
    name: "Outline",
    description:
      "A hairline and letters in its own color, as in the outline button. Pressed, it takes its fill inside the ring.",
  },
];

// What each size is for, said for a toggle: it stands beside the buttons of its size.
const toggleUses: Record<(typeof buttonSizes)[number]["key"], string> = {
  small: "In a toolbar or a tight row, beside other small controls.",
  default: "The size for every other place, beside a field or a button.",
  large: "Beside a large button, so the two stand at one height.",
};

export const toggleSizes = buttonSizes.map((size) => ({
  ...size,
  description: toggleUses[size.key],
}));
