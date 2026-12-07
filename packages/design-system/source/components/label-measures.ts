// What the Label measures, as data: the numbers the guidelines page shows. It has no
// "use client", so a page on the server reads it too. The component draws these numbers in its
// classes, and a test holds the two together, so a number here that the component no longer
// draws fails `pnpm test`. The label draws no size of its own, only a style of the type and a
// weight. Strengths are in percent.
export const measuresForLabel = {
  // The style of the type, the small one, and its weight, the weight of a button.
  style: "small",
  weight: "semi-bold",
  // Inside something that is disabled, the label dims to this share.
  dim: 50,
} as const;
