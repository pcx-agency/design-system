// What the badge page says about the badge. The classes themselves live with the badge, in the
// design system.

import type { BadgeProps } from "@pcx-agency/design-system/components/badge";
import { badgeMeasures as measures } from "@pcx-agency/design-system/measures/badge";

import { partColors } from "./part-colors";
import type { PartColor } from "./part-colors";

type ColorKey = PartColor["key"];

// What the page says about each color.
const notes: Record<ColorKey, string> = {
  "deep-tech-purple": "The ink of Deep Tech Purple, and its fill.",
  "electric-blue": "The ink of Electric Blue, and its 600 fill.",
  "digital-pink": "The ink of Digital Pink, and its 600 fill.",
  "innovation-yellow":
    "The ink of Innovation Yellow, with dark letters on its fill.",
  "ink":
    "The ink of the theme: light in the dark theme, dark in the light one.",
  "dark-ink": "The dark ink in every theme, for a light field.",
  "light-ink": "The light ink in every theme, for a dark field.",
};

// The colors are the ones every part takes. Only the note is the badge's own.
export type BadgeColor = PartColor;

export const badgeColors: readonly BadgeColor[] = partColors.map((entry) => ({
  ...entry,
  note: notes[entry.key],
}));

export type BadgeLook = {
  key: NonNullable<BadgeProps["variant"]>;
  name: string;
  description: string;
};

export const badgeLooks: readonly BadgeLook[] = [
  {
    key: "outline",
    name: "Outline",
    description: `A hairline in the ink at ${measures.strength} percent, and no field.`,
  },
  {
    key: "soft",
    name: "Soft",
    description: `No line, and a field of the ink at ${measures.washes.quiet} percent.`,
  },
  {
    key: "solid",
    name: "Solid",
    description: "The fill of the color, with the letters made for it.",
  },
];

export type BadgeSize = {
  key: NonNullable<BadgeProps["size"]>;
  name: string;
  // The height of the badge, in pixels. Each one is a multiple of the unit of space.
  height: number;
  description: string;
};

export const badgeSizes: readonly BadgeSize[] = [
  {
    key: "default",
    name: "Default",
    height: measures.heights.default,
    description: "Beside text, or in a row of facts.",
  },
  {
    key: "large",
    name: "Large",
    height: measures.heights.large,
    description: "Under a title, where a label stands alone.",
  },
];
