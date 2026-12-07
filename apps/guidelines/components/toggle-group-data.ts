// What the Toggle group page says about the group. The classes themselves live with the part,
// in the design system. The colors are the ones every part takes, and the heights are the
// button's, so they are read and never typed twice.

import type { ToggleGroupProps } from "@pcx-agency/design-system/components/toggle-group";
import { toggleGroupMeasures as measures } from "@pcx-agency/design-system/measures/toggle-group";

import { buttonSizes } from "./button-data";
import { partColors } from "./part-colors";

export const toggleGroupColors = partColors;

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
export const toggleGroupSizes = buttonSizes.map((size) => ({
  ...size,
  itemHeight: measures.pills[size.key],
}));

// How much shorter a pill item is than its group, read from the default size.
export const insidePill = measures.heights.default - measures.pills.default;
