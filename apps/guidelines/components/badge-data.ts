// What the badge page says about the badge. The classes themselves live with the badge, in the
// design system.

import { color } from "@pcx-agency/design-system/color";
import type { BadgeProps } from "@pcx-agency/design-system/components/badge";

type ColorKey = NonNullable<BadgeProps["color"]>;

export type BadgeColor = {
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

export const badgeColors: readonly BadgeColor[] = [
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

export type BadgeLook = {
  key: NonNullable<BadgeProps["variant"]>;
  name: string;
  description: string;
};

export const badgeLooks: readonly BadgeLook[] = [
  {
    key: "outline",
    name: "Outline",
    description: "A hairline in the ink at 40 percent, and no field.",
  },
  {
    key: "soft",
    name: "Soft",
    description: "No line, and a field of the ink at 10 percent.",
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
    height: 24,
    description: "Beside text, or in a row of facts.",
  },
  {
    key: "large",
    name: "Large",
    height: 28,
    description: "Under a title, where a label stands alone.",
  },
];

// The dot of a badge with a point, in pixels.
export const badgePoint = 6;

// The target of a press on a touch screen, in pixels, for a badge that is a link or a button.
export const badgePressTarget = 44;
