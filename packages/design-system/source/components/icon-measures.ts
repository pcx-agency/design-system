// What an icon measures, as data: the numbers the guidelines page shows. It has no "use client",
// so a page on the server reads it too. The stylesheet of the components draws these numbers,
// and a test holds the two together, so a number here that the stylesheet no longer draws fails
// `pnpm test`. Sizes and lines are in pixels.

export const iconMeasures = {
  // The grid Lucide draws its icons on.
  grid: 24,
  // The size an icon has when nothing sets one.
  size: 16,
  // The three sizes of an icon. Each is set by a class, on the icon or on the part around it.
  sizes: { small: 16, medium: 20, large: 24 },
  // The line at each size, fixed in pixels: it never scales with the drawing.
  lines: { small: 1.5, medium: 1.5, large: 2 },
  // The classes that set each size, written out in full so Tailwind finds them.
  classes: { small: "size-4", medium: "size-5", large: "size-6" },
} as const;
