// What the Components page says about the button. The classes themselves live with the button,
// in the design system.

import { color } from "@pcx-agency/design-system/color";
import type { ButtonProps } from "@pcx-agency/design-system/components/button";

type ColorKey = NonNullable<ButtonProps["color"]>;

export type ButtonColor = {
  key: ColorKey;
  // The short name, beside the row of the color.
  name: string;
  // The full name, for the read-out.
  nameInFull: string;
  note: string;
  // A field under the row of the color, as classes. An ink that stays the same in every theme
  // only reads on the other ground. The field names itself, so the focus outline follows it.
  field?: string;
};

// What the page says about each color. The shades are the ones the theme tokens name.
const notes: Record<ColorKey, string> = {
  "deep-tech-purple": "Light letters on the brand purple.",
  "electric-blue":
    "Light letters on Electric Blue 600, where they first reach AA.",
  "digital-pink":
    "Light letters on Digital Pink 600, where they first reach AA.",
  "innovation-yellow":
    "Dark letters on the brand yellow, where light ones can't reach AA.",
  "ink": "The ink of the theme: light in the dark one, dark in the light one.",
  "dark-ink": "The dark ink in every theme, for a light field.",
  "light-ink": "The light ink in every theme, for a dark field.",
};

export const buttonColors: readonly ButtonColor[] = [
  ...color.brands.map((brand) => ({
    key: brand.key,
    // "Deep Tech Purple" is "Purple" beside its row.
    name: brand.name.split(" ").at(-1) ?? brand.name,
    nameInFull: brand.name,
    note: notes[brand.key],
  })),
  {
    key: "ink",
    name: "Ink",
    nameInFull: "Ink",
    note: notes.ink,
  },
  {
    key: "dark-ink",
    name: "Dark ink",
    nameInFull: "Dark ink",
    note: notes["dark-ink"],
    field: "bg-light-ink on-light-field",
  },
  {
    key: "light-ink",
    name: "Light ink",
    nameInFull: "Light ink",
    note: notes["light-ink"],
    field: "bg-dark-ink on-dark-field",
  },
];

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
    description: "In a bar, or in a tight row.",
  },
  {
    key: "default",
    name: "Default",
    height: 40,
    description: "Everywhere else.",
  },
  {
    key: "large",
    name: "Large",
    height: 48,
    description: "The one action of an opening.",
  },
];
