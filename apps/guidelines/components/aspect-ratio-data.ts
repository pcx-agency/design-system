// What the Aspect ratio pages say about the part. The classes live with the part, and every
// number comes from its measures. The words are the words of an example project.

import { aspectRatioMeasures as measures } from "@pcx-agency/design-system/measures/aspect-ratio";

import { projectPages } from "./context-menu-data";

export type RatioKey = keyof typeof measures.ratios;

export type RatioKind = {
  key: RatioKey;
  name: string;
  description: string;
  code: string;
};

// A ratio in digits, the width first, such as "16:9". The owner ruled on 2026-12-09 that the
// numbers of an aspect ratio are written in digits, the odd ones too: they are the names
// people know the ratios by. The numbers come from the measures.
export const ratioNumbers = function ratioNumbers(key: RatioKey): string {
  const { width, height } = measures.ratios[key];
  return `${width}:${height}`;
};

// The number CSS takes for a ratio of the page: its width over its height.
export const ratioValue = function ratioValue(key: RatioKey): number {
  const { width, height } = measures.ratios[key];
  return width / height;
};

// The ratios the page shows, from the wide one to the tall one.
export const ratioKinds: readonly RatioKind[] = [
  {
    key: "wide",
    name: "Wide",
    description:
      "The ratio of a screen and of most video. It is the ratio a box takes when it is given none, or when it is given a value that is no number above zero.",
    code: "ratio={16 / 9}",
  },
  {
    key: "standard",
    name: "Standard",
    description:
      "A box a little taller than the wide one. It suits a card with a picture and a caption, where the picture needs more height than a screen does.",
    code: "ratio={4 / 3}",
  },
  {
    key: "square",
    name: "Square",
    description:
      "A box as tall as it is wide, such as the picture of a person or of a project. It stays a square at every width, because its ratio never changes.",
    code: "ratio={1}",
  },
  {
    key: "tall",
    name: "Tall",
    description:
      "The standard ratio turned on its side. It suits a poster, or the screen of a phone, and it grows taller as its column grows wider.",
    code: "ratio={3 / 4}",
  },
];

// The share of the row each ratio takes in the row of shapes, as a whole class, so Tailwind
// finds it. The shares stand to each other as the ratios do, so every box of the row comes out
// at the same height, and its width alone shows its ratio.
export const ratioShares: Record<RatioKey, string> = {
  wide: "flex-[128]",
  standard: "flex-[96]",
  square: "flex-[72]",
  tall: "flex-[54]",
};

// The size of a picture of a page at each shape, in pixels, as a tool would save it.
const pictureSizes: Record<RatioKey, { width: number; height: number }> = {
  wide: { width: 1600, height: 900 },
  standard: { width: 1600, height: 1200 },
  square: { width: 1200, height: 1200 },
  tall: { width: 1200, height: 1600 },
};

// The size of a picture at a shape, in words, such as "1600 by 900 pixels".
export const pictureSize = function pictureSize(key: RatioKey): string {
  const { width, height } = pictureSizes[key];
  return `${width} by ${height} pixels`;
};

// The pages of the project that have a picture: the pages every list of the project shows.
export const picturePages = projectPages.map((page) => page.name);

// The words of the screen in use: the pictures of the pages of the project, in one shape.
export const pictureWords = {
  title: "Page pictures",
  label: "The shape of the pictures",
  list: "The pictures of the pages",
  facts: { shape: "Shape", size: "Size of each picture", pages: "Pages" },
  // What the read-out says once a shape is chosen.
  chosen: (numbers: string) => `Shape set to ${numbers}`,
} as const;
