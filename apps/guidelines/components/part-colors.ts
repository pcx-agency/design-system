// The colors a part takes, and what the pages say about each. Every part that comes in colors
// takes these seven, so they live here rather than with one part.

import { color } from "@pcx-agency/design-system/color";
import type { ButtonProps } from "@pcx-agency/design-system/components/button";

type ColorKey = NonNullable<ButtonProps["color"]>;

export type PartColor = {
  key: ColorKey;
  // The short name, beside the row of the color.
  name: string;
  // The full name, for the read-out.
  nameInFull: string;
  note: string;
  // A field under the row of the color, as classes. An ink that stays the same in every theme
  // only reads on the other ground. The field names itself, so the focus outline follows it.
  field?: string;
  // The ink of the words and the code on that field, as classes, so they read on it in every
  // theme. A copy button is of the ink role, so the role is set again for it.
  onField?: string;
};

// What a page says about each color, for a part with letters on its fill, such as the button.
// The shades are the ones the theme tokens name.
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

export const partColors: readonly PartColor[] = [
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
    onField: "text-dark-ink [--role-ink:var(--role-dark-ink)]",
  },
  {
    key: "light-ink",
    name: "Light ink",
    nameInFull: "Light ink",
    note: notes["light-ink"],
    field: "bg-dark-ink on-dark-field",
    onField: "text-light-ink [--role-ink:var(--role-light-ink)]",
  },
];

// The colors of a part that holds a mark on its fill and no letters, such as the check of a
// Check box, the dot of a radio or the thumb of a switch. The mark takes the letters of the
// button on the same fill, so the notes name the mark in their place.
export const colorsForMark = function colorsForMark(
  mark: string,
): readonly PartColor[] {
  const notesForMark: Record<ColorKey, string> = {
    "deep-tech-purple": `A light ${mark} on the brand purple, as on the button.`,
    "electric-blue": `A light ${mark} on Electric Blue 600, as on the button.`,
    "digital-pink": `A light ${mark} on Digital Pink 600, as on the button.`,
    "innovation-yellow": `A dark ${mark} on the brand yellow, as on the button.`,
    "ink": notes.ink,
    "dark-ink": notes["dark-ink"],
    "light-ink": notes["light-ink"],
  };

  return partColors.map((entry) => ({
    ...entry,
    note: notesForMark[entry.key],
  }));
};
