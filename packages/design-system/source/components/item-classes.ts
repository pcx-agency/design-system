// The classes of the Item, in a file with no "use client": a server component can call them,
// which it can't do with what a client module exports. The item reads them here.

import { cva } from "class-variance-authority";

// What stands beside two lines of words keeps their height, 40 pixels, and stands at the top of
// the row: so with two lines its middle is the middle of the words, and where a description
// wraps it stays beside the name rather than drifting to the middle of a tall block. With one
// line the row centers it, and the words stand in its middle.
export const besideWords =
  "group-has-data-[slot=item-description]/item:self-start";

// The four brand colors of a tile, the colors of the Avatar under the same names. A color gives
// the tile one value, its ink: the color of the mark, of the line and of the field (the ink at
// 10 percent). The ink of every color is held to AA against the ground, so the mark and the
// line are found in both themes. A tile always stands in a color, so it has no ink of its own.
//
// The ink of Innovation Yellow in the light theme is its amber, the dark tone that can be
// read, so a yellow tile there is an amber mark and line on a beige field, as on the Empty.
// In the dark theme the ink is yellow itself.
export const tileColors = {
  "deep-tech-purple": "[--item-ink:var(--role-deep-tech-purple-ink)]",
  "electric-blue": "[--item-ink:var(--role-electric-blue-ink)]",
  "digital-pink": "[--item-ink:var(--role-digital-pink-ink)]",
  "innovation-yellow": "[--item-ink:var(--role-innovation-yellow-ink)]",
} as const;

// The look of the media, as classes. Every kind is 40 pixels tall, as tall as the two lines of
// words beside it. A mark is a bare icon of 20 pixels in the muted ink, in a box of 40, which
// holds an Avatar of 40 just as well. A tile is the same icon in a container with the corner of
// a control, on a field of its ink at 10 percent, with a line and a mark in that ink, as the
// Avatar draws a person in a color. A picture is a frame of 64 by 40 with the inner corner,
// which clips what stands in it.
export const itemMediaVariants = cva(
  `flex h-10 shrink-0 items-center justify-center ${besideWords} [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-5`,
  {
    variants: {
      variant: {
        default: "w-10 text-muted-ink",
        tile: "w-10 rounded-control border border-(color:--item-ink) bg-(color:--item-ink)/quiet text-(color:--item-ink)",
        picture: "w-16 overflow-hidden rounded-control-in-1",
      },
      color: tileColors,
    },
    defaultVariants: {
      variant: "default",
    },
  },
);
